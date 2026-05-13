import { useEffect, useState } from "react";
import axios from "axios";
import { CheckCircle2, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLeadForm } from "@/context/LeadFormContext";
import { ENGLISH_LEVELS } from "@/lib/sections";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LeadFormModal() {
  const { isOpen, source, closeForm } = useLeadForm();
  const [form, setForm] = useState({ name: "", english_level: "", phone: "", email: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm({ name: "", english_level: "", phone: "", email: "" });
      setErrors({});
      setSuccess(false);
      setLoading(false);
    }
  }, [isOpen]);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Моля въведете име";
    if (!form.english_level) e.english_level = "Изберете ниво";
    if (!form.phone.trim() || form.phone.trim().length < 5)
      e.phone = "Невалиден телефон";
    if (!emailRe.test(form.email.trim())) e.email = "Невалиден имейл";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await axios.post(`${API}/leads`, {
        name: form.name.trim(),
        english_level: form.english_level,
        phone: form.phone.trim(),
        email: form.email.trim(),
        source_button: source,
      });
      setSuccess(true);
    } catch (err) {
      const detail = err?.response?.data?.detail || "Възникна грешка. Опитайте отново.";
      setErrors({ _form: typeof detail === "string" ? detail : "Грешка при изпращане" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && closeForm()}>
      <DialogContent
        className="sm:max-w-[480px] bg-[#0a0b14] border border-white/10 text-white"
        data-testid="lead-form-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-[Outfit] text-2xl font-black tracking-tight">
            <span className="inline-flex items-center gap-2">
              <Sparkles size={18} className="text-cyan-400" />
              Запиши се за диагностика
            </span>
          </DialogTitle>
          <DialogDescription className="text-white/60">
            Оставете данните си — ще се свържем с вас за безплатна диагностика на нивото и план за обучение.
          </DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="ne-form__success" data-testid="lead-form-success">
            <div className="icon">
              <CheckCircle2 size={36} />
            </div>
            <h4>Заявката е изпратена!</h4>
            <p>Ще получите обаждане или съобщение в най-кратък срок.</p>
            <button
              type="button"
              className="ne-btn ne-btn--ghost mt-6"
              onClick={closeForm}
              data-testid="lead-form-close-success"
            >
              Затвори
            </button>
          </div>
        ) : (
          <form className="ne-form" onSubmit={handleSubmit} data-testid="lead-form">
            <div className="ne-form__source" data-testid="lead-form-source">
              Източник: {source}
            </div>

            <div className="ne-form__field">
              <label htmlFor="lead-name">Име</label>
              <input
                id="lead-name"
                type="text"
                placeholder="Вашето име"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                data-testid="lead-form-name"
                autoComplete="name"
              />
              {errors.name && <div className="err">{errors.name}</div>}
            </div>

            <div className="ne-form__field">
              <label htmlFor="lead-level">Ниво на английски</label>
              <Select
                value={form.english_level}
                onValueChange={(v) => update("english_level", v)}
              >
                <SelectTrigger
                  id="lead-level"
                  className="ne-select-trigger !h-12 !bg-white/5 !border-white/10 !text-white data-[placeholder]:!text-white/40 focus:!border-cyan-400 focus:!ring-2 focus:!ring-cyan-400/30"
                  data-testid="lead-form-level"
                >
                  <SelectValue placeholder="Изберете ниво" />
                </SelectTrigger>
                <SelectContent className="bg-[#0a0b14] border border-white/10 text-white">
                  {ENGLISH_LEVELS.map((lvl) => (
                    <SelectItem
                      key={lvl}
                      value={lvl}
                      className="text-white focus:bg-white/10 focus:text-white"
                      data-testid={`lead-form-level-option-${lvl}`}
                    >
                      {lvl}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.english_level && <div className="err">{errors.english_level}</div>}
            </div>

            <div className="ne-form__field">
              <label htmlFor="lead-phone">Телефон</label>
              <input
                id="lead-phone"
                type="tel"
                placeholder="+359 ..."
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                data-testid="lead-form-phone"
                autoComplete="tel"
              />
              {errors.phone && <div className="err">{errors.phone}</div>}
            </div>

            <div className="ne-form__field">
              <label htmlFor="lead-email">Имейл</label>
              <input
                id="lead-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                data-testid="lead-form-email"
                autoComplete="email"
              />
              {errors.email && <div className="err">{errors.email}</div>}
            </div>

            {errors._form && (
              <div className="err" data-testid="lead-form-error">
                {errors._form}
              </div>
            )}

            <button
              type="submit"
              className="ne-btn ne-form__submit"
              disabled={loading}
              data-testid="lead-form-submit"
            >
              {loading ? "Изпращане..." : "Изпрати заявката"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
