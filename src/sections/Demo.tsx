import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Textarea } from '@/components/ui/textarea'
import { labPlan } from './labPlan'
import { enquiryFor } from '@/shop/products.ts'

// Static hosts can either accept a form POST or provide a public booking address.
const endpoint = import.meta.env.VITE_DEMO_ENDPOINT?.trim() || ''
const email = import.meta.env.VITE_DEMO_EMAIL?.trim() || 'hello@prokits.example'

const INTEREST = new Map([
  ['hardware', 'Hardware'],
  ['academy', 'Academy'],
  ['platform', 'Platform'],
])

export function Demo() {
  const interest = useRef<HTMLSelectElement>(null)
  const message = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const select = interest.current
    const params = new URLSearchParams(window.location.search)
    const option = INTEREST.get(params.get('interest') ?? '')
    if (!select || !option) return
    if (!select.value) select.value = option

    const field = message.current
    // from a kit's page in the shop: only a variant in the catalogue is written into the message
    const enquiry = enquiryFor(params.get('item'))
    if (enquiry && field && !field.value) field.value = `${enquiry}\nQuantity: `

    const plan = labPlan(params.get('students'), params.get('group'))
    if (option === 'Hardware' && select.value === option && plan && field && !field.value) {
      field.value = `Class size: ${plan.students}\nStudents per group: ${plan.group}\nStations needed: ${plan.stations}`
    }
  }, [])

  return (
    <section className="section" id="demo" aria-labelledby="demo-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5 demo-intro">
            <h2 id="demo-h">Book a Demo</h2>
            <p className="t-lead">
              Tell us what you’d like to teach and how many students share the lab. We can discuss equipment, training and pricing during the demo.
            </p>
            <img src="/media/ac-bootcamps-800.webp" srcSet="/media/ac-bootcamps-1200.webp 2x" alt="Three engineers work together on a test rig." width={1200} height={800} loading="lazy" />
          </div>
          <form
            className="form demo__form span-6 start-7"
            action={endpoint || `mailto:${email}`}
            method="post"
            encType={endpoint ? 'multipart/form-data' : 'text/plain'}
            data-endpoint={endpoint}
            data-sending="Sending your demo request…"
            data-sent="Thanks for your request. We’ll email you to arrange a time."
            data-failed="We couldn’t send your request. Please try again."
          >
            <div className="field">
              <Label htmlFor="f-name">Name</Label>
              <Input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
              <p className="field__error" id="f-name-err" hidden>
                Enter your name.
              </p>
            </div>
            <div className="field">
              <Label htmlFor="f-email">Work email</Label>
              <Input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                aria-describedby="f-email-err"
              />
              <p className="field__error" id="f-email-err" hidden>
                Enter a valid work email.
              </p>
            </div>
            <div className="field">
              <Label htmlFor="f-institution">Institution</Label>
              <Input
                id="f-institution"
                name="institution"
                type="text"
                autoComplete="organization"
                required
                aria-describedby="f-institution-err"
              />
              <p className="field__error" id="f-institution-err" hidden>
                Enter your college or university.
              </p>
            </div>
            <div className="field">
              <Label htmlFor="f-role">Role</Label>
              <Input
                id="f-role"
                name="role"
                type="text"
                autoComplete="organization-title"
                required
                aria-describedby="f-role-err"
              />
              <p className="field__error" id="f-role-err" hidden>
                Enter your role.
              </p>
            </div>
            <div className="field field--full">
              <Label htmlFor="f-interest">What would you like to see?</Label>
              <NativeSelect
                ref={interest}
                id="f-interest"
                name="interest"
                required
                defaultValue=""
                aria-describedby="f-interest-err"
              >
                <NativeSelectOption value="" disabled hidden>
                  Choose a topic
                </NativeSelectOption>
                <NativeSelectOption value="Hardware">Hardware</NativeSelectOption>
                <NativeSelectOption value="Academy">Academy</NativeSelectOption>
                <NativeSelectOption value="Platform">Platform</NativeSelectOption>
                <NativeSelectOption value="All three">All three</NativeSelectOption>
              </NativeSelect>
              <p className="field__error" id="f-interest-err" hidden>
                Choose a demo topic.
              </p>
            </div>
            <div className="field field--full">
              <Label htmlFor="f-message">Message (optional)</Label>
              <Textarea ref={message} id="f-message" name="message" rows={4} />
            </div>
            <div className="btn-row">
              <Button type="submit" variant="primary">
                {endpoint ? 'Request a Demo' : 'Continue to Email'}
              </Button>
            </div>
            <p className="form__status" role="status" data-form-status="" />
            <p className="t-small form__note">
              {!endpoint && 'Your email app will open with a draft for you to send. '}
              We use what you send only to arrange your demo, as our <a href="/privacy/">Privacy Policy</a> explains.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
