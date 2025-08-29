import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const PRICING_TIERS = {
  1: 25,
  2: 15,
  3: 12.5
};

export default function PricingCalculator({ groupSize, duration = 60 }) {
  const pricePerStudent = PRICING_TIERS[groupSize] || 0;
  const totalCost = pricePerStudent * groupSize;

  return (
    <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-slate-900">
          <Calculator className="w-5 h-5 text-purple-600" />
          Lesson Pricing
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Pricing Breakdown */}
          <div className="grid grid-cols-3 gap-3">
            {Object.entries(PRICING_TIERS).map(([size, price]) => (
              <div key={size} className={`p-3 rounded-lg border transition-all ${
                groupSize === parseInt(size) 
                  ? 'border-purple-300 bg-purple-50 shadow-sm' 
                  : 'border-slate-200 bg-slate-50'
              }`}>
                <div className="text-center">
                  <p className="text-sm font-medium text-slate-700">{size} Student{size !== '1' ? 's' : ''}</p>
                  <p className="text-lg font-bold text-slate-900">${price}</p>
                  <p className="text-xs text-slate-500">per student</p>
                </div>
              </div>
            ))}
          </div>

          {groupSize > 0 && (
            <>
              <div className="h-px bg-slate-200" />
              
              {/* Current Selection */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-slate-900">Current Selection</h3>
                  <Badge className="bg-purple-600">
                    Group of {groupSize}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Price per student:</span>
                    <span className="font-medium">${pricePerStudent}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Number of students:</span>
                    <span className="font-medium">{groupSize}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Duration:</span>
                    <span className="font-medium">{duration} minutes</span>
                  </div>
                  <div className="h-px bg-purple-200" />
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-900 flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      Total Cost:
                    </span>
                    <span className="text-2xl font-bold text-purple-600">${totalCost}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}