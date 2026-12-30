 "use client";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function ApiDocsPage() {
  return <main className="min-h-screen bg-white text-black">
    <div className="border-b bg-[#100b19] px-5 py-6 text-white"><div className="mx-auto max-w-6xl"><h1 className="text-2xl font-black">NBAHURTING OFFICIAL API</h1><p className="mt-1 text-sm text-violet-200">Gaming Recharge API · OpenAPI 3.1</p></div></div>
    <div className="mx-auto max-w-6xl p-3 sm:p-6"><SwaggerUI url="/openapi.yaml" /></div>
  </main>;
}
