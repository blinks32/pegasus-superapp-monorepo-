import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, doc, setDoc, serverTimestamp, collectionData, query, where, docData } from '@angular/fire/firestore';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

export type OrderStatus =
  | 'pending_payment'
  | 'paid'
  | 'queued'
  | 'building'
  | 'ready'
  | 'failed'
  | 'cancelled';

export interface SuperAppOrder {
  id?: string;
  userId: string | null;
  plan: string;
  planPrice: string;
  status: OrderStatus;
  config: any;
  contact: { email: string; phone: string; name: string };
  buildId?: string | null;
  downloadUrls?: Record<string, string>;
  error?: string | null;
  createdAt: any;
  updatedAt: any;
}

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private firestore = inject(Firestore);
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  private guestId(): string {
    let id = localStorage.getItem('order_guest_id');
    if (!id) {
      id = 'guest_' + crypto.randomUUID();
      localStorage.setItem('order_guest_id', id);
    }
    return id;
  }

  currentOwnerId(): string {
    return this.auth.currentUser()?.uid || this.guestId();
  }

  /** Create the order in Firestore and kick the build worker. Returns the order id. */
  async submitOrder(plan: string, planPrice: string, config: any, contactEmail: string, contactPhone: string): Promise<string> {
    const user = this.auth.currentUser();
    const ownerId = this.currentOwnerId();
    const orderRef = await addDoc(collection(this.firestore, 'orders'), {
      userId: user?.uid ?? null,
      ownerId,
      plan,
      planPrice,
      status: 'queued',
      config,
      contact: {
        email: contactEmail || user?.email || '',
        phone: contactPhone || '',
        name: config.businessName || user?.displayName || '',
      },
      buildId: null,
      downloadUrls: {},
      error: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const orderId = orderRef.id;

    // Trigger the build worker; never block the UI if it is unreachable.
    this.http.post(`${environment.workerUrl}/order`, {
      order_id: orderId,
      owner_id: ownerId,
      user_id: ownerId,
      plan,
      config,
    }).pipe(catchError(() => of(null))).subscribe({
      next: (res: any) => {
        if (res?.build_id) {
          setDoc(doc(this.firestore, `orders/${orderId}`), { buildId: res.build_id, updatedAt: serverTimestamp() }, { merge: true }).catch(() => {});
        }
      },
      error: () => {},
    });

    return orderId;
  }

  /** Live list of the current owner's orders (newest first). */
  myOrders(ownerId: string): Observable<SuperAppOrder[]> {
    const q = query(collection(this.firestore, 'orders'), where('ownerId', '==', ownerId));
    return collectionData(q, { idField: 'id' }).pipe(
      map((docs: any[]) => docs.sort((a, b) => {
        const ta = a.createdAt?.toDate?.()?.getTime?.() || 0;
        const tb = b.createdAt?.toDate?.()?.getTime?.() || 0;
        return tb - ta;
      })),
      catchError(() => of([] as SuperAppOrder[]))
    );
  }

  orderDoc(orderId: string): Observable<SuperAppOrder | undefined> {
    return (docData(doc(this.firestore, `orders/${orderId}`), { idField: 'id' }) as any).pipe(
      catchError(() => of(undefined))
    );
  }
}
