import { useRef, useState, type FormEvent, type ChangeEvent } from 'react'
import emailjs from '@emailjs/browser'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import image1 from '../assets/images-self/image1.jpg'
import { contactInfo } from '../data/contact'
import SectionHeader from './SectionHeader'
import ImageContentSection, {
  ContentPanel,
} from './ui/ImageContentSection'
import AnimatedSection from './ui/AnimatedSection'

const serviceOptions = [
  'Commercial Cleaning',
  'Domestic Cleaning',
  'End of Lease Cleaning',
  'Deep Cleaning',
  'Other',
]

interface FormData {
  name: string
  phone: string
  email: string
  service: string
  message: string
}

interface FormErrors {
  name?: string
  phone?: string
  email?: string
  service?: string
}

const initialForm: FormData = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
}

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = 'Full name is required'
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  const phoneClean = data.phone.replace(/\s/g, '')
  if (!phoneClean) {
    errors.phone = 'Phone number is required'
  } else if (!/^0\d{9}$/.test(phoneClean)) {
    errors.phone = 'Enter a valid Australian phone number (e.g. 0481 333 549)'
  }

  if (!data.email.trim()) {
    errors.email = 'Email address is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address'
  }

  if (!data.service) {
    errors.service = 'Please select a service'
  }

  return errors
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="mt-1 text-xs font-medium text-red-600">{message}</p>
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [form, setForm] = useState<FormData>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    const nextValue =
      name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value
    setForm((prev) => {
      const updated = { ...prev, [name]: nextValue }
      if (touched[name as keyof FormData]) {
        setErrors(validate(updated))
      }
      return updated
    })
  }

  const handleBlur = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setForm((prev) => {
      setErrors(validate(prev))
      return prev
    })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    setTouched({ name: true, phone: true, email: true, service: true })
    setSubmitError('')

    if (Object.keys(validationErrors).length > 0 || !formRef.current) {
      return
    }

    if (
      !emailJsConfig.serviceId ||
      !emailJsConfig.templateId ||
      !emailJsConfig.publicKey
    ) {
      setSubmitError(
        'The enquiry form is not configured yet. Please contact us directly.',
      )
      return
    }

    setIsSending(true)

    try {
      await emailjs.sendForm(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        formRef.current,
        { publicKey: emailJsConfig.publicKey },
      )
      setSubmitted(true)
    } catch (error) {
      console.error('EmailJS failed to send the enquiry:', error)
      setSubmitError(
        'We could not send your enquiry right now. Please try again or contact us directly.',
      )
    } finally {
      setIsSending(false)
    }
  }

  const inputClass = (field: keyof FormErrors) =>
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
      errors[field] && touched[field as keyof FormData]
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-gray-200 focus:border-lime focus:ring-lime/20'
    }`

  const contactItems = [
    {
      icon: Phone,
      label: 'Phone',
      value: contactInfo.phone,
      href: contactInfo.phoneHref,
    },
    {
      icon: Mail,
      label: 'Email',
      value: contactInfo.email,
      href: contactInfo.emailHref,
    },
    {
      icon: MapPin,
      label: 'Service Area',
      value: contactInfo.area,
    },
    {
      icon: Clock,
      label: 'Hours',
      value: contactInfo.hours,
    },
  ]

  return (
    <ImageContentSection
      id="contact"
      image={image1}
      overlay="none"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <ContentPanel className="mx-auto max-w-2xl text-center">
            <SectionHeader
              label="Get In Touch"
              title="Request a Free Quote"
              description="Tell us about your cleaning needs and we will get back to you within 24 hours with a tailored quote."
            />
            <p className="mt-3 text-sm text-gray-600">
              Founder:{' '}
              <span className="font-bold text-forest">{contactInfo.founder}</span>
            </p>
          </ContentPanel>
        </AnimatedSection>

        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-5 lg:gap-8">
          <AnimatedSection
            delay={0.1}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1"
          >
            {contactItems.map((item) => {
              const Icon = item.icon
              return (
                <ContentPanel key={item.label} className="!p-4 sm:!p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime/15">
                      <Icon className="h-5 w-5 text-forest" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-0.5 block break-all font-semibold text-forest transition hover:text-lime sm:text-sm"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 font-semibold text-forest">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                </ContentPanel>
              )
            })}
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="lg:col-span-3">
            <ContentPanel>
              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lime/15">
                    <Send className="h-6 w-6 text-lime" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-forest">
                    Thank You!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-gray-600">
                    We have received your enquiry and will be in touch within
                    24 hours with your free quote.
                  </p>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-gray-700"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="John Smith"
                        className={inputClass('name')}
                      />
                      <FieldError
                        message={touched.name ? errors.name : undefined}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-gray-700"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[0-9]*"
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="0481 333 549"
                        className={inputClass('phone')}
                      />
                      <FieldError
                        message={touched.phone ? errors.phone : undefined}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="you@example.com"
                      className={inputClass('email')}
                    />
                    <FieldError
                      message={touched.email ? errors.email : undefined}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Service Required <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={inputClass('service')}
                    >
                      <option value="">Select a service...</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <FieldError
                      message={touched.service ? errors.service : undefined}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your property and cleaning needs..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-lime focus:ring-2 focus:ring-lime/20"
                    />
                  </div>

                  {submitError && (
                    <p role="alert" className="text-sm font-medium text-red-600">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-gray-900 shadow-md transition hover:bg-gold-light sm:w-auto"
                  >
                    {isSending ? 'Sending...' : 'Send Enquiry'}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </ContentPanel>
          </AnimatedSection>
        </div>
      </div>
    </ImageContentSection>
  )
}
