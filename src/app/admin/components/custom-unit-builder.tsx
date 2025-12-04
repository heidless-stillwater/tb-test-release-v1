"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle } from "lucide-react";

const formSchema = z.object({
  unitName: z.string().min(2, {
    message: "Unit name must be at least 2 characters.",
  }),
  unitSymbol: z.string().min(1, {
    message: "Unit symbol is required.",
  }),
  unitType: z.enum(["length", "weight", "volume", "temperature"], {
    required_error: "You need to select a unit type.",
  }),
  conversionFactor: z.coerce
    .number({
      required_error: "Conversion factor is required.",
      invalid_type_error: "Must be a number.",
    })
    .positive({ message: "Must be a positive number." }),
});

export default function CustomUnitBuilder() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      unitName: "",
      unitSymbol: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Unit Created!",
      description: `Successfully created ${values.unitName} (${values.unitSymbol}).`,
    });
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Build Custom Unit</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="unitName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unit Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Kilometer" {...field} />
                  </FormControl>
                  <FormDescription>
                    The full name of the unit.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="unitSymbol"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unit Symbol</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., km" {...field} />
                  </FormControl>
                  <FormDescription>
                    The short symbol for the unit.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="unitType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unit Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="length">Length</SelectItem>
                      <SelectItem value="weight">Weight</SelectItem>
                      <SelectItem value="volume">Volume</SelectItem>
                      <SelectItem value="temperature">Temperature</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    The physical quantity this unit measures.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="conversionFactor"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Conversion Factor</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 1000" {...field} />
                  </FormControl>
                  <FormDescription>
                    Factor relative to a base unit (e.g., 1000 for km to m).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Unit
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
