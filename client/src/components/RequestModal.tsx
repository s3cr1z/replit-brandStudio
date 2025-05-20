import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertThemeRequestSchema } from "@shared/schema";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface RequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Extend the schema with validation rules
const formSchema = insertThemeRequestSchema.extend({
  brandWebsite: z.string().url("Please enter a valid URL"),
  email: z.string().email("Please enter a valid email").or(z.string().length(0)).optional(),
});

type FormValues = z.infer<typeof formSchema>;

const RequestModal = ({ isOpen, onClose }: RequestModalProps) => {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      brandName: "",
      brandWebsite: "",
      reason: "",
      email: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: FormValues) => 
      apiRequest("POST", "/api/theme-requests", data)
        .then(res => res.json()),
    onSuccess: () => {
      toast({
        title: "Request submitted",
        description: "Thanks for your theme request! We'll review it soon.",
      });
      form.reset();
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Submission failed",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormValues) => {
    mutation.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Request New Theme</DialogTitle>
          <DialogDescription>
            Submit a request for a new brand theme that you'd like to see added to our collection.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="brandName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Brand Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="e.g., Slack, Adobe, etc." 
                      {...field}
                      disabled={mutation.isPending} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="brandWebsite"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Brand Website</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="https://brand-website.com" 
                      {...field} 
                      disabled={mutation.isPending}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Why do you want this theme?</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Tell us why you'd like to see this brand theme created..." 
                      className="h-24" 
                      {...field}
                      disabled={mutation.isPending} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Email (optional)</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="email@example.com" 
                      {...field}
                      disabled={mutation.isPending} 
                    />
                  </FormControl>
                  <FormMessage />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    We'll notify you when the theme is available.
                  </p>
                </FormItem>
              )}
            />

            <DialogFooter className="pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                disabled={mutation.isPending}
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Submitting..." : "Submit Request"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default RequestModal;
