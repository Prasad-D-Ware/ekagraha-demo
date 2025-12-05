"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

interface ProductDetailsFormProps {
  formData: {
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
  };
  onFormChange: (field: string, value: string | boolean | File | null) => void;
}

const brands = [
  { id: "1", name: "Exide" },
  { id: "2", name: "Amaron" },
  { id: "3", name: "LG" },
];

const categories = [
  { id: "1", name: "Battery" },
  { id: "2", name: "Electronics" },
  { id: "3", name: "Furniture" },
];

const subCategories = [
  { id: "1", name: "Inverter Battery", categoryId: "1" },
  { id: "2", name: "Automotive Battery", categoryId: "1" },
];

const sizes = [
  { id: "1", name: "150 Ah" },
  { id: "2", name: "200 Ah" },
];

const colours = [
  { id: "1", name: "Black" },
  { id: "2", name: "Black" },
  { id: "3", name: "Gray" },
];

const unitsOfMeasure = [
  { id: "1", name: "Piece" },
  { id: "2", name: "Kg" },
  { id: "3", name: "Litre" },
  { id: "4", name: "Meter" },
  { id: "5", name: "Box" },
  { id: "6", name: "Pack" },
];

const warrantyUnits = [
  { id: "months", name: "Months" },
  { id: "years", name: "Years" },
];

export function ProductDetailsForm({
  formData,
  onFormChange,
}: ProductDetailsFormProps) {
  const filteredSubCategories = formData.category
    ? subCategories.filter((sub) => sub.categoryId === formData.category)
    : subCategories;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="productCode" className="text-sm font-semibold text-[#1e3a5f]">
            Product Code <span className="text-red-500">*</span>
          </Label>
          <Input
            id="productCode"
            placeholder="Auto-Generated"
            value={formData.productCode}
            onChange={(e) => onFormChange("productCode", e.target.value)}
            className="h-11 border-gray-200 bg-white placeholder:text-gray-400"
            readOnly
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="productName" className="text-sm font-semibold text-[#1e3a5f]">
            Product Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="productName"
            placeholder="Enter Product Name"
            value={formData.productName}
            onChange={(e) => onFormChange("productName", e.target.value)}
            className="h-11 border-gray-200 bg-white placeholder:text-gray-400"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="printName" className="text-sm font-semibold text-[#1e3a5f]">
            Print Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="printName"
            placeholder="Enter Print Name"
            value={formData.printName}
            onChange={(e) => onFormChange("printName", e.target.value)}
            className="h-11 border-gray-200 bg-white placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="productImage" className="text-sm font-semibold text-[#1e3a5f]">
            Product Image
          </Label>
          <div className="relative">
            <Input
              id="productImage"
              type="file"
              accept="image/*"
              onChange={(e) => onFormChange("productImage", e.target.files?.[0] || null)}
              className="h-11 border-gray-200 bg-white file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:border-r file:border-gray-200 file:text-sm file:font-medium file:bg-transparent file:text-[#1e3a5f] hover:file:bg-gray-50"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="brand" className="text-sm font-semibold text-[#1e3a5f]">
            Brand
          </Label>
          <Select
            value={formData.brand}
            onValueChange={(value) => onFormChange("brand", value)}
          >
            <SelectTrigger className="h-11 border-gray-200 bg-white w-full">
              <SelectValue placeholder="Select Brand" />
            </SelectTrigger>
            <SelectContent>
              {brands.map((brand) => (
                <SelectItem key={brand.id} value={brand.id}>
                  {brand.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="category" className="text-sm font-semibold text-[#1e3a5f]">
            Category
          </Label>
          <Select
            value={formData.category}
            onValueChange={(value) => {
              onFormChange("category", value);
              onFormChange("subCategory", "");
            }}
          >
            <SelectTrigger className="h-11 border-gray-200 bg-white w-full">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="subCategory" className="text-sm font-semibold text-[#1e3a5f]">
            Sub-Category
          </Label>
          <Select
            value={formData.subCategory}
            onValueChange={(value) => onFormChange("subCategory", value)}
          >
            <SelectTrigger className="h-11 border-gray-200 bg-white w-full">
              <SelectValue placeholder="Select Sub-Category" />
            </SelectTrigger>
            <SelectContent>
              {filteredSubCategories.map((subCategory) => (
                <SelectItem key={subCategory.id} value={subCategory.id}>
                  {subCategory.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="size" className="text-sm font-semibold text-[#1e3a5f]">
            Size
          </Label>
          <Select
            value={formData.size}
            onValueChange={(value) => onFormChange("size", value)}
          >
            <SelectTrigger className="h-11 border-gray-200 bg-white w-full">
              <SelectValue placeholder="Select Size" />
            </SelectTrigger>
            <SelectContent>
              {sizes.map((size) => (
                <SelectItem key={size.id} value={size.id}>
                  {size.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="colour" className="text-sm font-semibold text-[#1e3a5f]">
            Colour
          </Label>
          <Select
            value={formData.colour}
            onValueChange={(value) => onFormChange("colour", value)}
          >
            <SelectTrigger className="h-11 border-gray-200 bg-white w-full">
              <SelectValue placeholder="Select Colour" />
            </SelectTrigger>
            <SelectContent>
              {colours.map((colour) => (
                <SelectItem key={colour.id} value={colour.id}>
                  {colour.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="unitOfMeasure" className="text-sm font-semibold text-[#1e3a5f]">
            Unit of Measure <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.unitOfMeasure}
            onValueChange={(value) => onFormChange("unitOfMeasure", value)}
          >
            <SelectTrigger className="h-11 border-gray-200 bg-white w-full">
              <SelectValue placeholder="Select Unit Of Measure" />
            </SelectTrigger>
            <SelectContent>
              {unitsOfMeasure.map((unit) => (
                <SelectItem key={unit.id} value={unit.id}>
                  {unit.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-[#1e3a5f]">
            Warranty Period
          </Label>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="24"
              value={formData.warrantyPeriod}
              onChange={(e) => onFormChange("warrantyPeriod", e.target.value)}
              className="h-11 border-gray-200 bg-white placeholder:text-gray-400 flex-1"
            />
            <Select
              value={formData.warrantyUnit}
              onValueChange={(value) => onFormChange("warrantyUnit", value)}
            >
              <SelectTrigger className="h-11 border-gray-200 bg-white w-[120px]">
                <SelectValue placeholder="Months" />
              </SelectTrigger>
              <SelectContent>
                {warrantyUnits.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id}>
                    {unit.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-[#1e3a5f]">
            Active Status
          </Label>
          <div className="flex items-center h-11 gap-3">
            <Switch
              checked={formData.activeStatus}
              onCheckedChange={(checked) => onFormChange("activeStatus", checked)}
              className="data-[state=checked]:bg-[#3BC8BA]"
            />
            <span className="text-sm text-[#1e3a5f]">
              {formData.activeStatus ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>
      <hr />

      <div className="flex">
        <div className="flex gap-6 items-center justify-center">
          <Label className="text-sm font-semibold text-[#1e3a5f]">
            Barcode 
          </Label>
          <div className="flex items-center gap-3">
            <Switch
              checked={formData.barcode}
              onCheckedChange={(checked) => onFormChange("barcode", checked)}
              className="data-[state=checked]:bg-[#3BC8BA]"
            />
            <span className="text-sm text-[#1e3a5f]">
              {formData.barcode ? "ON" : "OFF"}
            </span>
          </div>
          
        </div>
      </div>
    </div>
  );
}
