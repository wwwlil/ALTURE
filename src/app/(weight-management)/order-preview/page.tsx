import { OrderPreview } from '../../weight-management/order-preview';

export const metadata = { title: 'Order preview | ALTURE' };

export default function Page() {
  return (
    <section className="wm-section">
      <h1>Preview the order process</h1>
      <p>This demo uses fictional selections. It does not send orders, request health information, or take payment.</p>
      <OrderPreview />
    </section>
  );
}
