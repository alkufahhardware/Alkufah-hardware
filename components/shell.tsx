"use client";
import { Cart, Header, MobileMenu, Toast } from "./header";
import { Footer } from "./sections";
import { ProductView } from "./product-view";
import { StoreProvider } from "./store";
import { Assistant } from "./assistant";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <Header />
      <MobileMenu />
      {children}
      <Footer />
      <Cart />
      <ProductView />
      <Toast />
      <Assistant />
    </StoreProvider>
  );
}
