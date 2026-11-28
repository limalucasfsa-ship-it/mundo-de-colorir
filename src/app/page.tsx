import React, { Suspense } from "react";
import { StorefrontClient } from "@/components/StorefrontClient";
import {
  categories,
  faq,
  getAllProducts,
  getMainProduct,
  testimonials,
} from "@/data/catalog";

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <StorefrontClient
        categories={categories}
        products={getAllProducts()}
        mainProduct={getMainProduct()}
        testimonials={testimonials}
        faq={faq}
      />
    </Suspense>
  );
}
