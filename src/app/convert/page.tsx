"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";

type Unit = "meters" | "feet" | "kilograms" | "pounds";

const unitOptions = [
  { value: "meters", label: "Meters (m)" },
  { value: "feet", label: "Feet (ft)" },
  { value: "kilograms", label: "Kilograms (kg)" },
  { value: "pounds", label: "Pounds (lb)" },
];

export default function ConvertPage() {
  const { toast } = useToast();
  const [fromValue, setFromValue] = useState("1");
  const [toValue, setToValue] = useState("");
  const [fromUnit, setFromUnit] = useState<Unit>("meters");
  const [toUnit, setToUnit] = useState<Unit>("feet");

  const fromImage = PlaceHolderImages.find((img) => img.id === "convert_from");
  const toImage = PlaceHolderImages.find((img) => img.id === "convert_to");

  const handleConvert = () => {
    // This is a mock conversion.
    const from = parseFloat(fromValue);
    if (isNaN(from)) {
      toast({
        title: "Invalid Input",
        description: "Please enter a valid number to convert.",
        variant: "destructive",
      });
      return;
    }
    let result: number;
    if (fromUnit === "meters" && toUnit === "feet") {
      result = from * 3.28084;
    } else if (fromUnit === "feet" && toUnit === "meters") {
      result = from / 3.28084;
    } else if (fromUnit === "kilograms" && toUnit === "pounds") {
      result = from * 2.20462;
    } else if (fromUnit === "pounds" && toUnit === "kilograms") {
      result = from / 2.20462;
    } else if (fromUnit === toUnit) {
      result = from;
    } else {
      toast({
        title: "Conversion not supported",
        description: `Cannot convert from ${fromUnit} to ${toUnit}.`,
        variant: "destructive",
      });
      return;
    }

    setToValue(result.toFixed(4));
    toast({
      title: "Conversion Successful",
      description: `${fromValue} ${fromUnit} is ${result.toFixed(
        4
      )} ${toUnit}.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 font-headline">
        Unit Converter
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader>
            <CardTitle>From</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {fromImage && (
              <Image
                src={fromImage.imageUrl}
                alt={fromImage.description}
                width={400}
                height={300}
                className="rounded-md object-cover w-full aspect-[4/3]"
                data-ai-hint={fromImage.imageHint}
              />
            )}
            <Input
              type="number"
              placeholder="Enter value"
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value)}
              className="text-lg"
            />
            <Select
              onValueChange={(value: Unit) => setFromUnit(value)}
              defaultValue={fromUnit}
            >
              <SelectTrigger className="w-full text-lg">
                <SelectValue placeholder="Select a unit" />
              </SelectTrigger>
              <SelectContent>
                {unitOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>To</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {toImage && (
              <Image
                src={toImage.imageUrl}
                alt={toImage.description}
                width={400}
                height={300}
                className="rounded-md object-cover w-full aspect-[4/3]"
                data-ai-hint={toImage.imageHint}
              />
            )}
            <Input
              type="text"
              placeholder="Result"
              value={toValue}
              readOnly
              className="text-lg bg-muted"
            />
            <Select
              onValueChange={(value: Unit) => setToUnit(value)}
              defaultValue={toUnit}
            >
              <SelectTrigger className="w-full text-lg">
                <SelectValue placeholder="Select a unit" />
              </SelectTrigger>
              <SelectContent>
                {unitOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
        <Button size="lg" onClick={handleConvert}>
          <ArrowRight className="mr-2 h-5 w-5" />
          Convert
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/admin">
            <Settings className="mr-2 h-5 w-5" />
            Admin
          </Link>
        </Button>
      </div>
    </div>
  );
}
