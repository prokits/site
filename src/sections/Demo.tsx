import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Textarea } from '@/components/ui/textarea'

// `demo`, booking-form: the page's split, the words left and the form right on --g-alt (under 1024 the
// split stacks and the form sits on the section's ground, page.css). The fields are
// native and uncontrolled; system.js checks them on submit, writes each error under its field and the
// count in the status line. No form address was given, so the form is a mailto: on .example (the skill's
// stand-in) and no success line is ever shown.
export function Demo() {
  return (
    <section className="section" id="demo" aria-labelledby="demo-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-5">
            <h2 id="demo-h">Book a demo</h2>
            <p className="t-lead">
              Tell us your institution and what you want to see. We write back to your work email to set a time.
            </p>
          </div>
          <form
            className="form demo__form span-6 start-7"
            action="mailto:hello@prokits.example"
            method="post"
            encType="text/plain"
            data-endpoint=""
            data-sending="Sending your demo request…"
            data-sent="Your demo request is in. We will write to your work email to set a time."
            noValidate
          >
            <div className="field">
              <Label htmlFor="f-name">Name</Label>
              <Input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
              <p className="field__error" id="f-name-err" hidden>
                Write your full name.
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
                Write your work email in full, with the @ and the domain.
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
                Write the name of your college or university.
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
                Write your role, such as dean, head of department, lab in-charge or faculty.
              </p>
            </div>
            <div className="field field--full">
              <Label htmlFor="f-interest">Interested in</Label>
              <NativeSelect id="f-interest" name="interest" required defaultValue="" aria-describedby="f-interest-err">
                <NativeSelectOption value="" disabled hidden>
                  Choose one
                </NativeSelectOption>
                <NativeSelectOption value="Hardware">Hardware</NativeSelectOption>
                <NativeSelectOption value="Academy">Academy</NativeSelectOption>
                <NativeSelectOption value="Platform">Platform</NativeSelectOption>
                <NativeSelectOption value="All three">All three</NativeSelectOption>
              </NativeSelect>
              <p className="field__error" id="f-interest-err" hidden>
                Choose what you want to see: hardware, academy, platform or all three.
              </p>
            </div>
            <div className="field field--full">
              <Label htmlFor="f-message">Message</Label>
              <Textarea id="f-message" name="message" rows={4} />
            </div>
            <div className="btn-row">
              <Button type="submit" variant="primary">
                Book a demo
              </Button>
            </div>
            <p className="form__status" role="status" data-form-status="" />
            <p className="t-small muted">Prices are on request. Ask for them in your message.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
