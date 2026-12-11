import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { checkPassword, generatePassword } from "../../utils/password";
import { isEmail, isPhone } from "../../utils/validate";
import { AREAS, CITY, OTHER } from "../../data/locations";
import { EXPERIENCE, QUALIFICATIONS, SUBJECTS } from "../../data/subjects";
import Avatar from "../common/Avatar";
import { resizePhoto } from "../../utils/image";
import { fieldClass, PasswordInput, StrengthMeter } from "./PasswordField";

/* Text, colours and where to go after sign-up, for each kind of account */
const ROLE = {
  student: {
    icon: "📚",
    title: "Create your student account",
    sub: "Find tutors near you and start learning.",
    ring: "from-teal-300 via-cyan-300 to-teal-500",
    iconBg: "from-teal-400 to-cyan-500 shadow-teal-500/40",
    btn: "from-teal-500 to-cyan-500 text-white shadow-teal-500/40",
  },
  teacher: {
    icon: "🎓",
    title: "Create your teacher account",
    sub: "Share your knowledge and get students near you.",
    ring: "from-emerald-300 via-teal-200 to-emerald-500",
    iconBg: "from-emerald-400 to-teal-500 shadow-emerald-500/40",
    btn: "from-emerald-400 to-teal-400 text-slate-950 shadow-emerald-400/40",
  },
};

const LEVELS = ["Class 1 to 5", "Class 6 to 8", "SEE (Class 9 to 10)", "+2 (Class 11 to 12)", "Bachelor", "Other"];

function SignupForm({ role = "student" }) {
  const cfg = ROLE[role];
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [method, setMethod] = useState("email"); // "email" or "phone"
  const [form, setForm] = useState({ name: "", contact: "", level: "", area: "", place: "", qualification: "", experience: "", fee: "", subjects: [], teachAreas: [], bio: "", password: "", confirm: "" });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [suggested, setSuggested] = useState("");
  const [photo, setPhoto] = useState(""); // teacher profile photo (optional)
  const photoInput = useRef(null);

  const pickPhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be chosen again
    if (!file) return;
    try {
      setPhoto(await resizePhoto(file));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const pw = checkPassword(form.password);
  const mismatch = form.confirm.length > 0 && form.confirm !== form.password;

  const isTeacher = role === "teacher";
  const toggle = (key, value) =>
    setForm({
      ...form,
      [key]: form[key].includes(value) ? form[key].filter((v) => v !== value) : [...form[key], value],
    });

  const suggest = () => {
    const p = generatePassword();
    setForm({ ...form, password: p, confirm: p });
    setSuggested(p);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError("Please enter your full name.");
    if (method === "email" && !isEmail(form.contact)) return setError("Please enter a valid email address.");
    if (method === "phone" && !isPhone(form.contact)) return setError("Enter a valid Nepal mobile number, like 98XXXXXXXX.");
    if (!form.area) return setError("Please choose your area in Itahari.");
    if (form.area === OTHER && form.place.trim().length < 3) return setError("Please type your tole / ward / landmark in Itahari.");
    if (isTeacher) {
      if (form.subjects.length === 0) return setError("Please choose at least one subject you teach.");
      if (!form.qualification) return setError("Please choose your qualification.");
      if (!form.experience) return setError("Please choose your teaching experience.");
      const fee = Number(form.fee);
      if (!Number.isInteger(fee) || fee < 100 || fee > 100000) return setError("Enter your monthly fee in rupees, for example 3000.");
      if (form.teachAreas.length === 0) return setError("Please choose where you can teach in Itahari.");
    }
    if (!pw.ok) return setError("Your password needs at least 8 characters, with a letter and a number.");
    if (form.password !== form.confirm) return setError("The two passwords do not match.");
    if (!agree) return setError("Please accept the Terms and Privacy Policy to continue.");

    setError("");
    setBusy(true);
    const res = await signUp({
      role,
      name: form.name,
      email: method === "email" ? form.contact : "",
      phone: method === "phone" ? form.contact : "",
      password: form.password,
      extra: {
        city: CITY,
        area: form.area === OTHER ? form.place.trim() : form.area,
        ...(!isTeacher && form.level ? { level: form.level } : {}),
        ...(isTeacher
          ? {
              subjects: form.subjects,
              qualification: form.qualification,
              experience: form.experience,
              fee: Number(form.fee),
              teachAreas: form.teachAreas,
              bio: form.bio.trim(),
              photo, // "" when no photo: the card then shows the grey silhouette
              verified: false, // the admin approves teachers later
            }
          : {}),
      },
    });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    navigate("/", { replace: true, state: { signedUp: true, from: location.state?.from } });
  };

  const label = "text-sm font-semibold text-slate-200";

  return (
    <div className={`rounded-[2rem] bg-linear-to-br ${cfg.ring} p-[2px] shadow-2xl shadow-black/40`}>
      <div className="rounded-[1.9rem] bg-slate-950/85 p-6 backdrop-blur-2xl sm:p-8">
        <div className="flex items-center gap-4">
          <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${cfg.iconBg} text-2xl shadow-lg`}>
            {cfg.icon}
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-white">{cfg.title}</h1>
            <p className="text-sm text-slate-300">{cfg.sub}</p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div>
            <label className={label}>Full name</label>
            <input name="name" value={form.name} onChange={set} placeholder="Your full name" autoComplete="name" className={`${fieldClass} mt-1`} />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className={label}>{method === "email" ? "Email" : "Mobile number"}</label>
              <div className="grid grid-cols-2 rounded-full bg-white/10 p-0.5 text-xs font-bold">
                {["email", "phone"].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => { setMethod(m); setForm({ ...form, contact: "" }); setError(""); }}
                    className={`rounded-full px-3 py-1 transition ${method === m ? "bg-teal-500 text-white" : "text-slate-300 hover:text-white"}`}
                  >
                    {m === "email" ? "Email" : "Phone"}
                  </button>
                ))}
              </div>
            </div>
            <input
              name="contact"
              type={method === "email" ? "email" : "tel"}
              value={form.contact}
              onChange={set}
              placeholder={method === "email" ? "you@example.com" : "98XXXXXXXX"}
              autoComplete={method === "email" ? "email" : "tel"}
              className={`${fieldClass} mt-1`}
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className={label}>Your location</label>
              <span className="rounded-full bg-teal-400/15 px-2.5 py-0.5 text-xs font-bold text-teal-200 ring-1 ring-teal-300/30">📍 {CITY}</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">We are starting in Itahari. Pick the area closest to you.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[...AREAS, OTHER].map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setForm({ ...form, area: a })}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold ring-1 transition ${
                    form.area === a
                      ? "bg-teal-500 text-white ring-teal-300"
                      : "bg-white/10 text-slate-200 ring-white/15 hover:bg-white/15"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
            {form.area === OTHER && (
              <input
                name="place"
                value={form.place}
                onChange={set}
                placeholder="Your tole / ward / landmark, e.g. Ward 5, near ..."
                className={`${fieldClass} mt-3`}
              />
            )}
          </div>

          {!isTeacher && (
          <div>
            <label className={label}>Class / level <span className="font-normal text-slate-400">(optional)</span></label>
            <select name="level" value={form.level} onChange={set} className={`${fieldClass} mt-1`}>
              <option value="" className="text-slate-900">Select your level</option>
              {LEVELS.map((l) => <option key={l} value={l} className="text-slate-900">{l}</option>)}
            </select>
          </div>
          )}

          {isTeacher && (
            <>
              <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <Avatar src={photo} name={form.name} className="h-20 w-20 rounded-full ring-2 ring-emerald-300/40" />
                <div className="min-w-0">
                  <p className={label}>Profile photo <span className="font-normal text-slate-400">(optional)</span></p>
                  <p className="mt-0.5 text-xs text-slate-400">Students see it on your tutor card. A clear face photo works best.</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button type="button" onClick={() => photoInput.current?.click()} className="rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-extrabold text-slate-950 transition hover:-translate-y-0.5">
                      {photo ? "Change photo" : "Upload photo"}
                    </button>
                    {photo && (
                      <button type="button" onClick={() => setPhoto("")} className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-slate-200 hover:bg-white/15">
                        Remove
                      </button>
                    )}
                  </div>
                  <input ref={photoInput} type="file" accept="image/*" onChange={pickPhoto} className="hidden" />
                </div>
              </div>

              <div>
                <label className={label}>Subjects you teach</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SUBJECTS.map((x) => (
                    <button
                      key={x}
                      type="button"
                      onClick={() => toggle("subjects", x)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ring-1 transition ${
                        form.subjects.includes(x)
                          ? "bg-emerald-400 text-slate-950 ring-emerald-200"
                          : "bg-white/10 text-slate-200 ring-white/15 hover:bg-white/15"
                      }`}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={label}>Qualification</label>
                  <select name="qualification" value={form.qualification} onChange={set} className={`${fieldClass} mt-1`}>
                    <option value="" className="text-slate-900">Select</option>
                    {QUALIFICATIONS.map((x) => <option key={x} value={x} className="text-slate-900">{x}</option>)}
                  </select>
                </div>
                <div>
                  <label className={label}>Teaching experience</label>
                  <select name="experience" value={form.experience} onChange={set} className={`${fieldClass} mt-1`}>
                    <option value="" className="text-slate-900">Select</option>
                    {EXPERIENCE.map((x) => <option key={x} value={x} className="text-slate-900">{x}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className={label}>Your monthly fee (NPR)</label>
                <input name="fee" type="number" min="100" step="100" value={form.fee} onChange={set} placeholder="e.g. 3000" className={`${fieldClass} mt-1`} />
                <p className="mt-1 text-xs text-slate-400">You set your own fee. You can change it later.</p>
              </div>

              <div>
                <label className={label}>Where can you teach in Itahari?</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[...AREAS, "Anywhere in Itahari"].map((x) => (
                    <button
                      key={x}
                      type="button"
                      onClick={() => toggle("teachAreas", x)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ring-1 transition ${
                        form.teachAreas.includes(x)
                          ? "bg-emerald-400 text-slate-950 ring-emerald-200"
                          : "bg-white/10 text-slate-200 ring-white/15 hover:bg-white/15"
                      }`}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={label}>About you <span className="font-normal text-slate-400">(optional)</span></label>
                <textarea
                  name="bio"
                  rows={3}
                  maxLength={300}
                  value={form.bio}
                  onChange={set}
                  placeholder="A short introduction students will see on your profile."
                  className={`${fieldClass} mt-1 resize-none`}
                />
              </div>

              <p className="rounded-xl bg-emerald-400/10 px-4 py-3 text-xs text-emerald-100 ring-1 ring-emerald-300/30">
                ✓ After you sign up, our team checks your details and gives you the <b>Verified</b> badge. You can log in right away.
              </p>
            </>
          )}

          <div>
            <div className="flex items-center justify-between">
              <label className={label}>Password</label>
              <button type="button" onClick={suggest} className="text-xs font-bold text-teal-300 hover:underline">
                ✨ Suggest a strong password
              </button>
            </div>
            <div className="mt-1">
              <PasswordInput name="password" value={form.password} onChange={set} placeholder="Create a password" autoComplete="new-password" />
            </div>
            {suggested && form.password === suggested && (
              <p className="mt-2 rounded-lg bg-teal-400/10 px-3 py-2 text-xs text-teal-100 ring-1 ring-teal-300/30">
                We filled in a strong password for you. Press <b>Show</b> and save it somewhere safe (a password manager or a note) before you continue.
              </p>
            )}
            <StrengthMeter password={form.password} result={pw} />
          </div>

          <div>
            <label className={label}>Retype password</label>
            <div className="mt-1">
              <PasswordInput name="confirm" value={form.confirm} onChange={set} placeholder="Type the password again" autoComplete="new-password" />
            </div>
            {mismatch && <p className="mt-1.5 text-xs font-semibold text-rose-400">The passwords do not match yet.</p>}
            {form.confirm && !mismatch && form.password && <p className="mt-1.5 text-xs font-semibold text-emerald-300">✓ Passwords match</p>}
          </div>

          <label className="flex items-start gap-3 text-sm text-slate-300">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 accent-teal-500" />
            <span>I agree to the Terms of Use and Privacy Policy.</span>
          </label>

          {error && <p role="alert" className="rounded-xl bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-300 ring-1 ring-rose-400/30">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className={`w-full rounded-2xl bg-linear-to-r ${cfg.btn} py-3 font-extrabold shadow-lg transition duration-200 hover:-translate-y-0.5 disabled:opacity-60`}
          >
            {busy ? "Creating account..." : "Create account"}
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-sm text-slate-300 sm:flex-row">
          <span>
            Already have an account?{" "}
            <Link to="/login" state={location.state} className="font-bold text-teal-300 hover:underline">Login</Link>
          </span>
          <Link to="/signup" state={location.state} className="font-semibold text-slate-400 hover:text-white">← Change account type</Link>
        </div>
      </div>
    </div>
  );
}

export default SignupForm;
