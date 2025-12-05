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

interface PricingTaxationFormProps {
  formData: {
    hsnCode: string;
    gstRate: string;
    multiGst: boolean;
    mrp: string;
    salesPrice: string;
    discountPercent: string;
    costPrice: string;
    purchasePrice: string;
  };
  onFormChange: (field: string, value: string | boolean) => void;
}

const gstRates = [
  { value: "0", label: "0%" },
  { value: "5", label: "5%" },
  { value: "12", label: "12%" },
  { value: "18", label: "18%" },
  { value: "28", label: "28%" },
];

export function PricingTaxationForm({
  formData,
  onFormChange,
}: PricingTaxationFormProps) {
  const calculateCostPrice = () => {
    const mrp = parseFloat(formData.mrp) || 0;
    const discount = parseFloat(formData.discountPercent) || 0;
    const costPrice = mrp - (mrp * discount) / 100;
    return costPrice.toFixed(2);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="hsnCode" className="text-sm font-semibold text-[#1e3a5f]">
            HSN Code <span className="text-red-500">*</span>
          </Label>
          <Input
            id="hsnCode"
            placeholder="Enter HSN code"
            value={formData.hsnCode}
            onChange={(e) => onFormChange("hsnCode", e.target.value)}
            className="h-11 border-gray-200 bg-white placeholder:text-gray-400"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gstRate" className="text-sm font-semibold text-[#1e3a5f]">
            GST % <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.gstRate}
            onValueChange={(value) => onFormChange("gstRate", value)}
          >
            <SelectTrigger className="h-11 border-gray-200 bg-white w-full">
              <SelectValue placeholder="Select GST Rate" />
            </SelectTrigger>
            <SelectContent>
              {gstRates.map((rate) => (
                <SelectItem key={rate.value} value={rate.value}>
                  {rate.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-[#1e3a5f]">
            Enable Multi-GST
          </Label>
          <div className="flex items-center h-11 gap-3">
            <Switch
              checked={formData.multiGst}
              onCheckedChange={(checked) => onFormChange("multiGst", checked)}
              className="data-[state=checked]:bg-[#3BC8BA]"
            />
            <span className="text-sm text-[#1e3a5f]">
              {formData.multiGst ? "ON" : "OFF"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="mrp" className="text-sm font-semibold text-[#1e3a5f]">
            MRP <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              ₹
            </span>
            <Input
              id="mrp"
              type="number"
              placeholder="0.00"
              value={formData.mrp}
              onChange={(e) => onFormChange("mrp", e.target.value)}
              className="h-11 pl-7 border-gray-200 bg-white placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="salesPrice" className="text-sm font-semibold text-[#1e3a5f]">
            Sales Price <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              ₹
            </span>
            <Input
              id="salesPrice"
              type="number"
              placeholder="0.00"
              value={formData.salesPrice}
              onChange={(e) => onFormChange("salesPrice", e.target.value)}
              className="h-11 pl-7 border-gray-200 bg-white placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="discountPercent" className="text-sm font-semibold text-[#1e3a5f]">
            Discount %
          </Label>
          <div className="relative">
            <Input
              id="discountPercent"
              type="number"
              placeholder="0"
              value={formData.discountPercent}
              onChange={(e) => onFormChange("discountPercent", e.target.value)}
              className="h-11 pr-8 border-gray-200 bg-white placeholder:text-gray-400"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
              %
            </span>
          </div>
        </div>
      </div>
      <hr />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-[#1e3a5f]">
            Cost Price
          </Label>
          <div className="h-11 px-3 flex items-center rounded-lg bg-[#EFF2F5] w-full">
            <span className="text-gray-500 mr-1">₹</span>
            <span className="text-[#1e3a5f]">{calculateCostPrice()}</span>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-[#1e3a5f]">
            Purchase Price
          </Label>
          <div className="h-11 px-3 flex items-center rounded-lg bg-[#EFF2F5] w-full">
            <span className="text-gray-500 mr-1">₹</span>
            <span className="text-[#1e3a5f]">{formData.purchasePrice || "0.00"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
