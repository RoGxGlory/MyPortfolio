import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useLanguage } from "@/i18n/LanguageProvider";

const Contact = () => {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const schema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .trim()
          .min(1, t("contact.requiredName"))
          .max(100, t("contact.maxName")),
        email: z
          .string()
          .trim()
          .email(t("contact.invalidEmail"))
          .max(255, t("contact.maxEmail")),
        message: z
          .string()
          .trim()
          .min(1, t("contact.requiredMessage"))
          .max(1000, t("contact.maxMessage")),
      }),
    [t]
  );

  type ContactFormData = z.infer<typeof schema>;

  const form = useForm<ContactFormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const handleSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    const API_URL = "https://myportfolio-6ack.onrender.com/api/send-email";

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Network response was not ok");
      toast.success(t("contact.success"));
      form.reset();
    } catch {
      toast.error(t("contact.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center animate-fade-in">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            {t("contact.title1")}{" "}
            <span className="text-gradient">{t("contact.title2")}</span>
          </h2>
          <p className="text-lg text-muted-foreground">{t("contact.subtitle")}</p>
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="glass-card rounded-2xl p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("contact.name")}</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="border-border bg-background/50"
                          placeholder={t("contact.namePlaceholder")}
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
                      <FormLabel>{t("contact.email")}</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          className="border-border bg-background/50"
                          placeholder={t("contact.emailPlaceholder")}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("contact.message")}</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          className="min-h-[150px] border-border bg-background/50"
                          placeholder={t("contact.messagePlaceholder")}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="glow-primary w-full gap-2 bg-primary hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? t("contact.sending") : t("contact.send")}
                </Button>
              </form>
            </Form>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href="mailto:benabdeljalilrayane1@gmail.com"
              className="glass-card rounded-xl p-5 text-center transition-transform hover:scale-[1.02]"
            >
              <Mail className="mx-auto mb-2 h-7 w-7 text-primary" />
              <h3 className="mb-1 font-semibold">Email</h3>
              <p className="break-all text-sm text-muted-foreground">benabdeljalilrayane1@gmail.com</p>
            </a>
            <div className="glass-card rounded-xl p-5 text-center">
              <MessageSquare className="mx-auto mb-2 h-7 w-7 text-primary" />
              <h3 className="mb-1 font-semibold">Discord</h3>
              <p className="text-sm text-muted-foreground">_rog</p>
            </div>
            <a
              href="https://github.com/RoGxGlory"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-xl p-5 text-center transition-transform hover:scale-[1.02]"
            >
              <Github className="mx-auto mb-2 h-7 w-7 text-primary" />
              <h3 className="mb-1 font-semibold">GitHub</h3>
              <p className="text-sm text-muted-foreground">RoGxGlory</p>
            </a>
            <a
              href="https://www.linkedin.com/in/rayane-benabdeljalil-"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-xl p-5 text-center transition-transform hover:scale-[1.02]"
            >
              <Linkedin className="mx-auto mb-2 h-7 w-7 text-primary" />
              <h3 className="mb-1 font-semibold">LinkedIn</h3>
              <p className="text-sm text-muted-foreground">Rayane Benabdeljalil</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
