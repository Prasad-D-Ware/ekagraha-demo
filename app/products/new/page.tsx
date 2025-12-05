"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ProductDetailsForm,
  PricingTaxationForm,
} from "@/components/products";

interface ProductFormData {
  productCode: string;
  productName: string;
  printName: string;
  productImage: File | null;
  brand: string;
  category: string;
  subCategory: string;
  size: string;
  colour: string;
  unitOfMeasure: string;
  warrantyPeriod: string;
  warrantyUnit: string;
  activeStatus: boolean;
  barcode: boolean;
  hsnCode: string;
  gstRate: string;
  multiGst: boolean;
  mrp: string;
  salesPrice: string;
  discountPercent: string;
  costPrice: string;
  purchasePrice: string;
}

const initialFormData: ProductFormData = {
  productCode: "",
  productName: "",
  printName: "",
  productImage: null,
  brand: "",
  category: "",
  subCategory: "",
  size: "",
  colour: "",
  unitOfMeasure: "",
  warrantyPeriod: "24",
  warrantyUnit: "months",
  activeStatus: true,
  barcode: true,
  hsnCode: "85078000",
  gstRate: "",
  multiGst: false,
  mrp: "",
  salesPrice: "",
  discountPercent: "",
  costPrice: "",
  purchasePrice: "",
};

export default function AddNewProductPage() {
  const [formData, setFormData] = useState<ProductFormData>(initialFormData);
  const [activeTab, setActiveTab] = useState("details");

  const handleFormChange = (field: string, value: string | boolean | File | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCancel = () => {
    setFormData(initialFormData);
  };

  const handleSave = () => {
    console.log("Saving product:", formData);
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.history.back()}
                className="text-[#1e3a5f] hover:text-[#1e3a5f]/80 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="hidden md:block md:text-2xl font-bold text-[#1e3a5f]">
                Add New Product
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={handleCancel}
                className="text-[#1e3a5f] hover:text-[#1e3a5f]/80 hover:bg-transparent font-medium"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                className="bg-[#3BC8BA] hover:bg-[#2fb3a6] text-white font-medium px-6 rounded-md"
              >
                Save Product
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="px-6 lg:px-8 py-6">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-4"
        >
          <TabsList className="grid w-full grid-cols-2  bg-[#EFF2F5] gap-0 rounded-lg border border-gray-200 overflow-hidden p-0.5">
            <TabsTrigger
              value="details"
              className="h-full rounded-md  border-r  data-[state=active]:bg-white data-[state=active]:text-[#1e3a5f] data-[state=active]:shadow-none data-[state=inactive]:bg-[#EFF2F5] data-[state=inactive]:text-[#64748b] font-medium transition-colors"
            >
              Product Details
            </TabsTrigger>
            <TabsTrigger
              value="pricing"
              className="h-full rounded-md data-[state=active]:bg-white data-[state=active]:text-[#1e3a5f] data-[state=active]:shadow-none data-[state=inactive]:bg-[#f1f5f9] data-[state=inactive]:text-[#64748b] font-medium transition-colors"
            >
              Pricing & Taxation
            </TabsTrigger>
          </TabsList>

          <Card className="border border-gray-200 shadow-none rounded-2xl p-1">
            <CardContent className="p-6">
              <TabsContent value="details" className="mt-0">
                <ProductDetailsForm
                  formData={{
                    productCode: formData.productCode,
                    productName: formData.productName,
                    printName: formData.printName,
                    productImage: formData.productImage,
                    brand: formData.brand,
                    category: formData.category,
                    subCategory: formData.subCategory,
                    size: formData.size,
                    colour: formData.colour,
                    unitOfMeasure: formData.unitOfMeasure,
                    warrantyPeriod: formData.warrantyPeriod,
                    warrantyUnit: formData.warrantyUnit,
                    activeStatus: formData.activeStatus,
                    barcode: formData.barcode,
                  }}
                  onFormChange={handleFormChange}
                />
              </TabsContent>

              <TabsContent value="pricing" className="mt-0">
                <PricingTaxationForm
                  formData={{
                    hsnCode: formData.hsnCode,
                    gstRate: formData.gstRate,
                    multiGst: formData.multiGst,
                    mrp: formData.mrp,
                    salesPrice: formData.salesPrice,
                    discountPercent: formData.discountPercent,
                    costPrice: formData.costPrice,
                    purchasePrice: formData.purchasePrice,
                  }}
                  onFormChange={handleFormChange}
                />
              </TabsContent>
            </CardContent>
          </Card>
        </Tabs>
      </main>
    </div>
  );
}
