"use client";

import { contactInfo } from "@/data/contact";
import { MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-4">
          <p className="text-orange-600 font-semibold text-sm uppercase tracking-wide mb-2">
            VISIT US
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Location
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Come visit our state-of-the-art facility. We&apos;re conveniently located and ready to serve you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Map */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=Multi+Engineers+%26+Spring+Works+No.19+Burrows+Rd+Nuwara+Eliya+22200&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-96"
            ></iframe>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Address & Contact */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Address
                    </h3>
                    <p className="text-gray-600">
                      {contactInfo.address.street}
                      {contactInfo.address.district && (
                        <>
                          <br />
                          {contactInfo.address.district}
                        </>
                      )}
                      <br />
                      {contactInfo.address.cityStateZip}
                    </p>
                  </div>
                </div>

                {/* Contact */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Contact</h3>
                    <div className="space-y-3">
                      <a
                        href={`tel:${contactInfo.contact.phone.replace(/[^0-9]/g, "")}`}
                        className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Phone className="w-5 h-5" />
                        <span className="font-semibold">{contactInfo.contact.phone}</span>
                      </a>
                      <a
                        href={`mailto:${contactInfo.contact.email}`}
                        className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Mail className="w-5 h-5" />
                        <span>{contactInfo.contact.email}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Working Hours
                  </h3>
                  <div className="space-y-2">
                    {contactInfo.workingHours.map((schedule, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <span className="text-gray-600 font-medium">
                          {schedule.days}
                        </span>
                        <span className="text-gray-900 font-semibold">
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
