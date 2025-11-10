import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Ruler } from "lucide-react";

const sizeChartData = {
  columns: ["US", "UK", "EU", "CM"],
  rows: [
    ["6", "5", "38", "24"],
    ["7", "6", "40", "25"],
    ["8", "7", "41", "26"],
    ["9", "8", "42", "27"],
    ["10", "9", "43", "28"],
    ["11", "10", "44", "29"],
    ["12", "11", "45", "30"],
  ],
};

export default function SizeChart() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
          <Ruler className="h-4 w-4 mr-2" />
          Size Guide
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Size Chart</DialogTitle>
          <DialogDescription>
            Measurement guide for finding your perfect fit
          </DialogDescription>
        </DialogHeader>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {sizeChartData.columns.map((col) => (
                  <th key={col} className="border p-2 bg-muted text-muted-foreground font-medium text-sm">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizeChartData.rows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, cellIdx) => (
                    <td key={cellIdx} className="border p-2 text-center">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p>• Measure your foot length from heel to toe</p>
          <p>• If between sizes, go up for a more comfortable fit</p>
          <p>• Sizes may vary slightly by style</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}