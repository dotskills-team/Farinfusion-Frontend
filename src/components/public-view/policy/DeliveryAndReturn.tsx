import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Keep in step with DELIVERY_AREAS in the checkout page
const charges = [
  { area: "Inside Dhaka City", charge: 60 },
  { area: "Savar / Keraniganj", charge: 80 },
  { area: "Outside Dhaka City", charge: 120 },
];

const DeliveryAndReturnPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-6">
      <div className="container mx-auto max-w-3xl space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold uppercase text-center text-[#1e2a38]">
          Delivery &amp; Return
        </h1>

        <Card>
          <CardHeader>
            <CardTitle>Delivery Charge</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-600">
            <ul className="divide-y">
              {charges.map(({ area, charge }) => (
                <li key={area} className="flex justify-between py-3">
                  <span>{area}</span>
                  <span className="font-semibold text-[#1e2a38]">৳{charge}</span>
                </li>
              ))}
            </ul>
            <p className="pt-3">Payment is Cash on Delivery.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Return &amp; Exchange</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-gray-600">
            <p>For a return or exchange, please contact us with your order number.</p>
            <p>
              WhatsApp:{" "}
              <a className="font-semibold underline" href="https://wa.me/8801805999422">
                +880 1805-999422
              </a>
            </p>
            <p>
              Email:{" "}
              <a className="font-semibold underline" href="mailto:farinfusion@gmail.com">
                farinfusion@gmail.com
              </a>
            </p>
            <Link className="inline-block font-semibold underline" href="/our-contacts">
              Contact page
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DeliveryAndReturnPage;
