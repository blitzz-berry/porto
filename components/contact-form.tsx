"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters.")
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });

  function onSubmit(values: ContactValues) {
    const mailto = new URL("mailto:alief.ilham@example.com");
    mailto.searchParams.set("subject", values.subject);
    mailto.searchParams.set(
      "body",
      `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
    );
    window.open(mailto.toString(), "_self");
    setSent(true);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
      <div className="grid gap-2">
        <label className="text-sm font-semibold" htmlFor="name">
          Name
        </label>
        <Input id="name" placeholder="Your name" {...register("name")} />
        {errors.name ? (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        ) : null}
      </div>
      <div className="grid gap-2">
        <label className="text-sm font-semibold" htmlFor="email">
          Email
        </label>
        <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
        {errors.email ? (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        ) : null}
      </div>
      <div className="grid gap-2">
        <label className="text-sm font-semibold" htmlFor="subject">
          Subject
        </label>
        <Input id="subject" placeholder="Project or opportunity" {...register("subject")} />
        {errors.subject ? (
          <p className="text-sm text-destructive">{errors.subject.message}</p>
        ) : null}
      </div>
      <div className="grid gap-2">
        <label className="text-sm font-semibold" htmlFor="message">
          Message
        </label>
        <Textarea id="message" placeholder="Tell me about the role or project" {...register("message")} />
        {errors.message ? (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        ) : null}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        <Send className="h-4 w-4" />
        Send Message
      </Button>
      {sent ? (
        <p className="text-sm text-muted-foreground">
          Your email client has been opened with the message prepared.
        </p>
      ) : null}
    </form>
  );
}
