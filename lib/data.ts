import { Activity, AlignCenter, Ambulance, HeartPulse, ShieldCheck, Sparkles, Stethoscope, Users, type LucideIcon } from "lucide-react";
export type Service = { slug:string; title:string; short:string; description:string; icon:LucideIcon; duration:string; accent:string; includes:string[] };
export const services: Service[] = [
  { slug:"teeth-cleaning", title:"Teeth Cleaning", short:"Preventive care", description:"A gentle, thorough clean that protects your gums, freshens your smile, and helps prevent future problems.", icon:Sparkles, duration:"45–60 min", accent:"bg-ocean-100 text-ocean-700", includes:["Plaque and tartar removal","Gum health check","Personalized home-care tips"] },
  { slug:"whitening", title:"Professional Whitening", short:"Cosmetic dentistry", description:"Safely brighten your teeth with a dentist-supervised treatment tailored to your smile and sensitivity.", icon:Activity, duration:"60–90 min", accent:"bg-amber-50 text-amber-700", includes:["Shade consultation","Sensitivity protection","Take-home care guidance"] },
  { slug:"braces", title:"Braces & Aligners", short:"Orthodontics", description:"Modern teeth-straightening options for teens and adults, planned around your goals and daily routine.", icon:AlignCenter, duration:"Consultation", accent:"bg-violet-50 text-violet-700", includes:["Digital smile assessment","Clear aligner options","Progress monitoring"] },
  { slug:"implants", title:"Dental Implants", short:"Restorative care", description:"Strong, natural-looking tooth replacement designed to restore comfortable eating and confident smiling.", icon:ShieldCheck, duration:"Personalized plan", accent:"bg-mint-100 text-mint-600", includes:["3D treatment planning","Restoration options","Long-term care plan"] },
  { slug:"emergency-care", title:"Emergency Dental Care", short:"Same-day help", description:"Fast, reassuring care for tooth pain, swelling, broken teeth, or other urgent dental concerns.", icon:Ambulance, duration:"Same-day priority", accent:"bg-rose-50 text-rose-700", includes:["Urgent assessment","Pain relief","Clear next-step treatment"] }
];
export const doctors = [
  { name:"Dr. Maya Chen", role:"Lead Dentist & Cosmetic Specialist", experience:"12 years experience", bio:"Known for her calm chairside manner, Dr. Chen helps patients feel informed and comfortable at every visit.", initials:"MC", colors:"from-ocean-100 via-white to-mint-100", badge:"DDS" },
  { name:"Dr. Daniel Brooks", role:"Implant & Restorative Dentist", experience:"10 years experience", bio:"Dr. Brooks combines precision planning with a practical approach to long-lasting restorative treatment.", initials:"DB", colors:"from-mint-100 via-white to-blue-100", badge:"DMD" },
  { name:"Dr. Sofia Rivera", role:"Family Dentist & Orthodontics", experience:"8 years experience", bio:"Dr. Rivera loves building positive dental habits and creating confident smiles for patients of every age.", initials:"SR", colors:"from-violet-100 via-white to-ocean-100", badge:"DDS" }
];
export const testimonials = [
  { quote:"I had put off the dentist for years. The whole team explained everything clearly and never made me feel judged.", name:"Emily R.", treatment:"New patient exam" },
  { quote:"The clinic is spotless, appointments run on time, and Dr. Brooks made my implant process far easier than I expected.", name:"Marcus T.", treatment:"Dental implant" },
  { quote:"My daughter used to be nervous about dental visits. Now she asks when we are going back.", name:"Nina P.", treatment:"Family dentistry" }
];
export const faqs = [
  { question:"Are you accepting new patients?", answer:"Yes. We welcome adults, children, and families. Request an appointment online or call the clinic and our care coordinator will help you get started." },
  { question:"Do you offer same-day emergency appointments?", answer:"We reserve limited space for urgent concerns each day. Call as early as possible and we will do our best to see you the same day." },
  { question:"What should I bring to my first visit?", answer:"Bring a photo ID, insurance details if applicable, a list of current medications, and any recent dental records or X-rays." },
  { question:"Do you offer payment plans?", answer:"Yes. We provide flexible payment options for eligible treatment plans and review costs clearly before care begins." },
  { question:"How often should I have a dental checkup?", answer:"Most patients benefit from a checkup and cleaning every six months. Your dentist may recommend a different schedule based on your needs." }
];
export const reasons = [
  { title:"Gentle, human care", text:"We listen first, explain clearly, and move at a pace that feels right for you.", icon:HeartPulse },
  { title:"Modern technology", text:"Digital imaging and precise planning make visits more comfortable and efficient.", icon:Stethoscope },
  { title:"Care for every age", text:"One trusted dental home for children, adults, and every smile in between.", icon:Users },
  { title:"Transparent guidance", text:"Clear options, upfront costs, and no pressure—just care you can feel confident about.", icon:ShieldCheck }
];
