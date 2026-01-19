import Hero from '../components/Hero'
import './TermsConditions.css'

function TermsConditions() {
  return (
    <div className="terms-page">
      <Hero 
        title="Terms & Conditions"
        subtitle="Our terms of service and legal information"
      />

      <section className="terms-section">
        <div className="container">
          <div className="terms-content">
            <h2>Terms & Conditions</h2>
            
            <div className="term-block">
              <h3>1. Service Agreement</h3>
              <p>
                By requesting services from Plumbco, you agree to our terms and conditions. Our services are provided on an as-needed basis unless otherwise specified in a service contract. All work is performed in accordance with local building codes and regulations.
              </p>
            </div>

            <div className="term-block">
              <h3>2. Payment Terms</h3>
              <p>
                Payment is due upon completion of service unless credit has been approved in advance. We accept all major credit cards, checks, and cash. A service call fee of $99 applies unless a maintenance plan is in effect. Additional charges apply for parts and extended service calls.
              </p>
            </div>

            <div className="term-block">
              <h3>3. Warranty</h3>
              <p>
                All work performed by Plumbco is guaranteed. Parts are covered for 30 days from the date of installation under our standard warranty. Extended warranties are available for purchase. Warranties do not cover damage resulting from misuse or failure to follow maintenance recommendations.
              </p>
            </div>

            <div className="term-block">
              <h3>4. Cancellation Policy</h3>
              <p>
                Service appointments must be cancelled at least 24 hours in advance to avoid a cancellation fee. Monthly maintenance plans can be cancelled with 30 days' notice. Contracts for major work require written cancellation request.
              </p>
            </div>

            <div className="term-block">
              <h3>5. Liability</h3>
              <p>
                Plumbco is not responsible for damage to property not directly related to our services. Our liability is limited to the cost of repairs or replacement of the specific item that was damaged due to our negligence. We maintain liability insurance for all our operations.
              </p>
            </div>

            <div className="term-block">
              <h3>6. Emergency Services</h3>
              <p>
                Emergency services are available 24/7. Emergency calls outside of business hours (Monday-Friday 8am-6pm, Saturday 9am-5pm) may incur additional charges. Emergency services are subject to availability and current call volume.
              </p>
            </div>

            <div className="term-block">
              <h3>7. Safety</h3>
              <p>
                All customers must ensure safe access to work areas. Plumbco reserves the right to refuse service if conditions are unsafe for our technicians. Customers are responsible for the safety of children and pets during service visits.
              </p>
            </div>

            <div className="term-block">
              <h3>8. Privacy</h3>
              <p>
                We respect your privacy and protect all personal information in accordance with applicable laws. Your information will never be shared with third parties without your consent, except as required by law.
              </p>
            </div>

            <div className="term-block">
              <h3>9. Changes to Terms</h3>
              <p>
                Plumbco reserves the right to modify these terms and conditions at any time. Changes will be effective upon posting to our website. Your continued use of our services constitutes acceptance of modified terms.
              </p>
            </div>

            <div className="term-block">
              <h3>10. Contact Information</h3>
              <p>
                For questions about these terms and conditions, please contact us:
                <br /> Phone: (800) 123-4567
                <br /> Email: info@plumbco.com
                <br /> Address: 7 Green Lake Street, Crawfordsville, IN 47933
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TermsConditions
