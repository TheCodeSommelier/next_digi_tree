import { CourseId } from "./(pages)/(product)/courses/[id]/page";
import { ProductId } from "./types/Product";

type ProductArgs = {
  productId: ProductId;
};

type CourseArgs = {
  courseId: CourseId;
};

export const ROUTES = {
  home: () => "/",
  products: () => "/products",
  product: ({ productId }: ProductArgs) => `/packages/${productId}`,
  contact: () => "/contacts",
  aboutUs: () => "/about-us",
  faq: () => "/faq",
  termsOfService: () => "/terms-of-service",
  privacPolicy: () => "/privacy-policy",
  cookies: () => "/cookies",
  courses: ({ courseId }: CourseArgs) => `/courses/${courseId}`,
  getBook: () =>
    "https://www.zonerpress.cz/digitalni-zlato?srsltid=AfmBOopmi5T0pJf2_tRzgTs4aPdXotySVbcTrYghfhKGRunOeYCbOuuh",
};
