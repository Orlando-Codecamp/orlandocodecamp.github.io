---
layout: page
title: Become a Sponsor
permalink: /become-a-sponsor/
description: "Partner with Orlando Code Camp 2027 and connect with 400+ developers, engineers, and tech professionals."
nav_exclude: true
---

{% assign now = site.time | date: "%Y-%m-%d" %}
{% comment %}
Each after_* value is the first day after the date it names: a deadline or price window is expired once now reaches it.
All of these are ISO dates, so comparing them as text also compares them as dates.
The conditions below set each state for the day the site was built. The data attributes carry the same dates and badge
texts to assets/js/sponsor-deadlines.js, which sets each state again for today's date in Eastern time. A row or entry
without data-active-from is active until it expires, and one without data-badge-upcoming has no badge before it is active.
{% endcomment %}
{% assign after_dec31 = "2027-01-01" %}
{% assign after_jan30 = "2027-01-31" %}
{% assign after_feb28 = "2027-03-01" %}
{% assign after_mar16 = "2027-03-17" %}
{% assign after_mar30 = "2027-03-31" %}
{% assign after_mar31 = "2027-04-01" %}
{% assign after_apr3 = "2027-04-04" %}
{% assign after_apr10 = "2027-04-11" %}
{% assign badge_expired = "Expired" %}
{% assign badge_act_now = "Act now!" %}
{% assign badge_coming_up = "Coming up!" %}
{% assign badge_20_off_act_now = "20% off: Act now!" %}
{% assign badge_10_off_act_now = "10% off: Act now!" %}
{% assign badge_10_off = "10% off" %}
{% capture sponsor_pdf_url %}{{ "/assets/doc/Orlando-Code-Camp-2027-Sponsor-Info.pdf" | relative_url }}{% endcapture %}

<div class="sponsor-info-page">

<div class="banner banner-cta mb-8">
  <h3 class="banner-title">19th Annual Orlando Code Camp</h3>
  <p class="banner-description">April 17th, 2027 &mdash; Seminole State College, Sanford, FL</p>
  <p class="text-muted mb-4">Join us in supporting Central Florida's largest free developer conference.</p>
  <div class="sponsor-banner-actions">
    <a href="mailto:sponsors@orlandocodecamp.com" class="btn btn-primary btn-lg">Get in Touch</a>
    <a href="{{ sponsor_pdf_url }}" class="btn btn-secondary btn-lg">Sponsor Information (PDF)</a>
  </div>
</div>

<h2>Event Overview</h2>

<p>Code Camps are <strong>free, one-day learning events</strong> for programming professionals and students with a focus on .NET and other related technologies. They are community-driven mini developer conferences, free of charge to attendees and open to presenters of all experience levels.</p>

<div class="info-cards-grid mt-6 mb-8">
  <div class="info-card text-center">
    <div class="stat-number">400+</div>
    <div class="stat-label">Attendees</div>
  </div>
  <div class="info-card text-center">
    <div class="stat-number">75+</div>
    <div class="stat-label">Speakers</div>
  </div>
  <div class="info-card text-center">
    <div class="stat-number">70+</div>
    <div class="stat-label">Sessions</div>
  </div>
</div>

<div class="info-card mb-6">
  <h3 class="info-card-title">Our Goals</h3>
  <ul class="goals-list">
    <li><strong>First-class training</strong> &mdash; A free event as good as or better than similar paid conferences</li>
    <li><strong>Networking</strong> &mdash; Excellent opportunities for software professionals, vendors, and employers</li>
    <li><strong>Speaker development</strong> &mdash; Growing the local speaker pool with mentorship for new presenters</li>
    <li><strong>Sponsor relationships</strong> &mdash; A great venue for highlighting your products, services, or finding .NET talent</li>
  </ul>
</div>

<p>Our target audience is Software, IT, and Database professionals and managers working in the state of Florida, ranging from beginning to senior level positions. We advertise via .NET and SQL user groups, local blogs, community newsletters, Microsoft events, Twitter, and LinkedIn.</p>

<hr>

<h2>Sponsorship Levels</h2>

<div class="sponsor-levels-table-wrapper">
  <table class="sponsor-levels-table">
    <thead>
      <tr>
        <th class="benefit-col">Benefits</th>
        <th class="tier-col tier-bronze">Bronze</th>
        <th class="tier-col tier-silver">Silver</th>
        <th class="tier-col tier-gold">Gold</th>
        <th class="tier-col tier-platinum">Platinum</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Logo in communications &amp; website</td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
      </tr>
      <tr>
        <td>Flyer &amp; swag in attendee bags</td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
      </tr>
      <tr>
        <td>May donate prizes for end of day raffle</td>
        <td class="check-cell"></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
      </tr>
      <tr>
        <td>Sponsor table in Common Area</td>
        <td class="check-cell"></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
      </tr>
      <tr>
        <td>Logo on T-shirt back</td>
        <td class="check-cell"></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
      </tr>
      <tr>
        <td>Invitation to a fancy Speaker Party (night before event)</td>
        <td class="check-cell"></td>
        <td class="check-cell"></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
      </tr>
      <tr>
        <td>Speaking time during keynote</td>
        <td class="check-cell"></td>
        <td class="check-cell"></td>
        <td class="check-cell"></td>
        <td class="check-cell"><span class="check-mark">&#10003;</span></td>
      </tr>
    </tbody>
    {% if site.show_sponsor_pricing %}
    <tfoot>
      <tr class="pricing-row discount-row{% if now >= after_dec31 %} discount-expired{% else %} discount-active{% endif %}" data-expired-from="{{ after_dec31 }}" data-badge-active="{{ badge_20_off_act_now }}" data-badge-expired="{{ badge_expired }}">
        <td>Until Dec 31st {% if now >= after_dec31 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% else %}<span class="discount-badge active">{{ badge_20_off_act_now }}</span>{% endif %}<span class="pricing-terms">20% off, Net 30</span></td>
        <td class="price-cell">$800</td>
        <td class="price-cell">$1,600</td>
        <td class="price-cell">$2,400</td>
        <td class="price-cell">$3,200</td>
      </tr>
      <tr class="pricing-row discount-row{% if now >= after_feb28 %} discount-expired{% elsif now >= after_dec31 %} discount-active{% endif %}" data-active-from="{{ after_dec31 }}" data-expired-from="{{ after_feb28 }}" data-badge-upcoming="{{ badge_10_off }}" data-badge-active="{{ badge_10_off_act_now }}" data-badge-expired="{{ badge_expired }}">
        <td>Jan 1st to Feb 28th {% if now >= after_feb28 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_dec31 %}<span class="discount-badge active">{{ badge_10_off_act_now }}</span>{% else %}<span class="discount-badge">{{ badge_10_off }}</span>{% endif %}<span class="pricing-terms">10% off, Net 30</span></td>
        <td class="price-cell">$900</td>
        <td class="price-cell">$1,800</td>
        <td class="price-cell">$2,700</td>
        <td class="price-cell">$3,600</td>
      </tr>
      <tr class="pricing-row discount-row{% if now >= after_mar16 %} discount-expired{% elsif now >= after_feb28 %} discount-active{% endif %}" data-active-from="{{ after_feb28 }}" data-expired-from="{{ after_mar16 }}" data-badge-active="{{ badge_act_now }}" data-badge-expired="{{ badge_expired }}">
        <td>Mar 1st to Mar 16th {% if now >= after_mar16 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_feb28 %}<span class="discount-badge active">{{ badge_act_now }}</span>{% endif %}<span class="pricing-terms">No discount, Net 14</span></td>
        <td class="price-cell">$1,000</td>
        <td class="price-cell">$2,000</td>
        <td class="price-cell">$3,000</td>
        <td class="price-cell">$4,000</td>
      </tr>
    </tfoot>
    {% endif %}
  </table>
</div>

{% unless site.show_sponsor_pricing %}
<div class="banner banner-info mt-6">
  Sponsorship pricing and deadlines for 2027 are being finalized. Email <a href="mailto:sponsors@orlandocodecamp.com">sponsors@orlandocodecamp.com</a> and we will send them to you as soon as they are ready.
</div>
{% endunless %}

{% if site.show_sponsor_opportunities %}
<hr>

<h2>Additional Sponsorship Opportunities</h2>

<p>Your organization may also be interested in sponsoring high-profile portions of Orlando Code Camp. In cases where sponsorship level is included, sponsors may later opt to increase their level by providing the difference.</p>

<div class="additional-sponsorships">
  {% for opportunity in site.data.sponsor_opportunities %}
    {% assign claimed_by = nil %}
    {% if site.show_sponsor_claims %}
      {% for sponsor in site.data.sponsors %}
        {% if sponsor.sponsorType == opportunity.sponsorType %}
          {% assign claimed_by = sponsor.name %}
        {% endif %}
      {% endfor %}
    {% endif %}
    <div class="additional-sponsor-card{% if claimed_by %} claimed{% endif %}">
      {% if claimed_by %}
        <div class="claimed-banner">Claimed by {{ claimed_by }}</div>
      {% else %}
        <div class="available-badge">Available</div>
      {% endif %}
      <div class="additional-sponsor-header">
        <h4>{{ opportunity.name }}</h4>
        {% if site.show_sponsor_pricing %}<span class="additional-sponsor-price">{{ opportunity.price }}</span>{% endif %}
      </div>
      <ul>
        {% for benefit in opportunity.benefits %}
          <li>{{ benefit }}</li>
        {% endfor %}
      </ul>
    </div>
  {% endfor %}
</div>

{% if site.show_sponsor_pricing %}
<p class="text-muted text-sm mt-4"><em>Please note: these sponsorships are for specific budget items, so we can no longer offer early-payment discounts on additional sponsorship opportunities due to increased costs in recent years.</em></p>
{% endif %}
{% endif %}

<hr>

<h2>Event Logistics</h2>

<div class="info-card mb-6">
  <h3 class="info-card-title">Event Day Schedule</h3>
  <div class="schedule-overview">
    <div class="schedule-item">
      <span class="schedule-time">7:30 AM</span>
      <span class="schedule-desc">Registration opens, breakfast, sponsor setup begins</span>
    </div>
    <div class="schedule-item">
      <span class="schedule-time">8:00 to 9:15 AM</span>
      <span class="schedule-desc">Keynote (J building) with speaking time for Platinum sponsors, sponsor setup continues</span>
    </div>
    <div class="schedule-item">
      <span class="schedule-time">9:30 to 11:20 AM</span>
      <span class="schedule-desc">2 morning sessions</span>
    </div>
    <div class="schedule-item">
      <span class="schedule-time">11:20 AM to 12:15 PM</span>
      <span class="schedule-desc">Lunch</span>
    </div>
    <div class="schedule-item">
      <span class="schedule-time">12:15 to 2:05 PM</span>
      <span class="schedule-desc">2 early afternoon sessions</span>
    </div>
    <div class="schedule-item">
      <span class="schedule-time">2:05 to 2:30 PM</span>
      <span class="schedule-desc">Break</span>
    </div>
    <div class="schedule-item">
      <span class="schedule-time">2:30 to 4:20 PM</span>
      <span class="schedule-desc">2 late afternoon sessions, common area tear down during the last session</span>
    </div>
    <div class="schedule-item">
      <span class="schedule-time">4:30 PM to end</span>
      <span class="schedule-desc">Raffle (Silver and above) and closing</span>
    </div>
    <div class="schedule-item">
      <span class="schedule-time">6:00 PM</span>
      <span class="schedule-desc">Attendee Party (nearby)</span>
    </div>
  </div>
</div>

<p>Sessions run for <strong>50 minutes</strong> with <strong>10-minute breaks</strong> inside three 2-session blocks. A lunch break and an afternoon break give attendees time to visit sponsors. Breakfast, lunch, snacks, and drinks are provided on site. After the event, there is a networking party for everyone.</p>

<hr>

<h2>Sponsor Information</h2>

<div class="event-highlight mb-6">
  <span class="highlight-icon">&#128197;</span>
  <div class="highlight-content">
    Silver and above sponsors get a standard <strong>6-ft folding table and 2 chairs</strong> in the common area of the UP building, where attendees pass through all day after the keynote ends. All sponsors should bring the marketing materials and swag for their table and have someone at the table for the whole event.
  </div>
</div>

<div class="info-card mb-6">
  <h3 class="info-card-title">What to Bring</h3>
  <p class="text-muted text-sm">The organizers have a standing policy of not sharing attendees' personal data directly with anyone, so we recommend bringing these for your table:</p>
  <ul class="entrance-list">
    <li>Business cards</li>
    <li>Branded swag</li>
    <li>Banner / sign</li>
    <li>Raffle prize</li>
  </ul>
  <p class="text-muted text-sm mt-4">A raffle prize at your table helps you collect business cards and contact information. If you are giving away a prize in the closing raffle, let us know by the last session block. You will get a chance to speak before your prize is given away, and you choose whether the winners are drawn from your own entries or from the general pool.</p>
</div>

<div class="banner banner-info mb-6">
  <strong>Special requests:</strong> Send special requests, such as additional chairs, to <a href="mailto:sponsors@orlandocodecamp.com">sponsors@orlandocodecamp.com</a> at least 2 weeks before the event.
</div>

<div class="banner banner-warning mb-6">
  <strong>Attendee bags:</strong> Please limit marketing material to one piece of paper. One or more additional small branded items can also be included. Items are due by April 10.
</div>

<div class="banner banner-info mb-6">
  <strong>Logos:</strong> Please email us your logos as soon as possible so we can announce your sponsorship on the event site and social media and include your logo on the event T-shirt. We require a <strong>vector (SVG or EPS)</strong> logo for T-shirts, signs, and other printed materials, and one or more <strong>PNG or JPEG</strong> logos for the website, social media, and emails. The deadline is March 31.
</div>

{% if site.show_sponsor_pricing %}
<hr>

<h2>Important Deadlines</h2>

<div class="deadlines-list">
  <div class="deadline-item{% if now >= after_dec31 %} deadline-expired{% else %} deadline-active{% endif %}" data-expired-from="{{ after_dec31 }}" data-badge-active="{{ badge_act_now }}" data-badge-expired="{{ badge_expired }}">
    <div class="deadline-date">
      <span class="deadline-weekday">Thu</span>
      <span class="deadline-day">Dec 31</span>
    </div>
    <div class="deadline-info">
      <strong>Last day for invoicing with the 20% early discount (Net 30)</strong>
      <span class="text-muted">Level: All</span>
    </div>
    {% if now >= after_dec31 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% else %}<span class="discount-badge active">{{ badge_act_now }}</span>{% endif %}
  </div>

  <div class="deadline-item{% if now >= after_jan30 %} deadline-expired{% elsif now >= after_dec31 %} deadline-active{% endif %}" data-active-from="{{ after_dec31 }}" data-expired-from="{{ after_jan30 }}" data-badge-active="{{ badge_act_now }}" data-badge-expired="{{ badge_expired }}">
    <div class="deadline-date">
      <span class="deadline-weekday">Sat</span>
      <span class="deadline-day">Jan 30</span>
    </div>
    <div class="deadline-info">
      <strong>Last day for receipt of payment with the 20% early discount</strong>
      <span class="text-muted">Level: All</span>
    </div>
    {% if now >= after_jan30 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_dec31 %}<span class="discount-badge active">{{ badge_act_now }}</span>{% endif %}
  </div>

  <div class="deadline-item{% if now >= after_feb28 %} deadline-expired{% elsif now >= after_jan30 %} deadline-active{% endif %}" data-active-from="{{ after_jan30 }}" data-expired-from="{{ after_feb28 }}" data-badge-active="{{ badge_act_now }}" data-badge-expired="{{ badge_expired }}">
    <div class="deadline-date">
      <span class="deadline-weekday">Sun</span>
      <span class="deadline-day">Feb 28</span>
    </div>
    <div class="deadline-info">
      <strong>Last day for invoicing with the 10% discount (Net 30)</strong>
      <span class="text-muted">Level: All</span>
    </div>
    {% if now >= after_feb28 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_jan30 %}<span class="discount-badge active">{{ badge_act_now }}</span>{% endif %}
  </div>

  <div class="deadline-item{% if now >= after_mar16 %} deadline-expired{% elsif now >= after_feb28 %} deadline-active{% endif %}" data-active-from="{{ after_feb28 }}" data-expired-from="{{ after_mar16 }}" data-badge-active="{{ badge_act_now }}" data-badge-expired="{{ badge_expired }}">
    <div class="deadline-date">
      <span class="deadline-weekday">Tue</span>
      <span class="deadline-day">Mar 16</span>
    </div>
    <div class="deadline-info">
      <strong>Last day for invoicing at full rate (Net 14)</strong>
      <span class="text-muted">Level: All</span>
    </div>
    {% if now >= after_mar16 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_feb28 %}<span class="discount-badge active">{{ badge_act_now }}</span>{% endif %}
  </div>

  <div class="deadline-item{% if now >= after_mar30 %} deadline-expired{% elsif now >= after_mar16 %} deadline-active{% endif %}" data-active-from="{{ after_mar16 }}" data-expired-from="{{ after_mar30 }}" data-badge-active="{{ badge_act_now }}" data-badge-expired="{{ badge_expired }}">
    <div class="deadline-date">
      <span class="deadline-weekday">Tue</span>
      <span class="deadline-day">Mar 30</span>
      <span class="deadline-countdown">18 days out</span>
    </div>
    <div class="deadline-info">
      <strong>Last day for receipt of payment with the 10% early discount</strong>
      <strong>Last day for receipt of payment at full rate</strong>
      <span class="text-muted">Level: All</span>
    </div>
    {% if now >= after_mar30 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_mar16 %}<span class="discount-badge active">{{ badge_act_now }}</span>{% endif %}
  </div>

  <div class="deadline-item{% if now >= after_mar31 %} deadline-expired{% elsif now >= after_mar30 %} deadline-active{% endif %}" data-active-from="{{ after_mar30 }}" data-expired-from="{{ after_mar31 }}" data-badge-active="{{ badge_coming_up }}" data-badge-expired="{{ badge_expired }}">
    <div class="deadline-date">
      <span class="deadline-weekday">Wed</span>
      <span class="deadline-day">Mar 31</span>
      <span class="deadline-countdown">17 days out</span>
    </div>
    <div class="deadline-info">
      <strong>Last day for the SVG logo for T-shirts and printed materials</strong>
      <strong>Last day for the PNG or JPEG logo for the website and emails</strong>
      <span class="text-muted">Level: Silver and above</span>
    </div>
    {% if now >= after_mar31 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_mar30 %}<span class="discount-badge active">{{ badge_coming_up }}</span>{% endif %}
  </div>

  <div class="deadline-item{% if now >= after_apr3 %} deadline-expired{% elsif now >= after_mar31 %} deadline-active{% endif %}" data-active-from="{{ after_mar31 }}" data-expired-from="{{ after_apr3 }}" data-badge-active="{{ badge_coming_up }}" data-badge-expired="{{ badge_expired }}">
    <div class="deadline-date">
      <span class="deadline-weekday">Sat</span>
      <span class="deadline-day">Apr 3</span>
      <span class="deadline-countdown">14 days out</span>
    </div>
    <div class="deadline-info">
      <strong>Last day for special requests for sponsor tables, such as additional chairs or other special considerations</strong>
      <span class="text-muted">Level: Silver and above</span>
    </div>
    {% if now >= after_apr3 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_mar31 %}<span class="discount-badge active">{{ badge_coming_up }}</span>{% endif %}
  </div>

  <div class="deadline-item{% if now >= after_apr10 %} deadline-expired{% elsif now >= after_apr3 %} deadline-active{% endif %}" data-active-from="{{ after_apr3 }}" data-expired-from="{{ after_apr10 }}" data-badge-active="{{ badge_coming_up }}" data-badge-expired="{{ badge_expired }}">
    <div class="deadline-date">
      <span class="deadline-weekday">Sat</span>
      <span class="deadline-day">Apr 10</span>
      <span class="deadline-countdown">7 days out</span>
    </div>
    <div class="deadline-info">
      <strong>Last day for marketing materials and swag for attendees to be received in Orlando</strong>
      <span class="text-muted">Level: Bronze and above</span>
    </div>
    {% if now >= after_apr10 %}<span class="discount-badge expired">{{ badge_expired }}</span>{% elsif now >= after_apr3 %}<span class="discount-badge active">{{ badge_coming_up }}</span>{% endif %}
  </div>
</div>

<p class="text-muted text-sm">The shipping address for materials is in the <a href="{{ sponsor_pdf_url }}">Sponsor Information PDF</a>. You can also email <a href="mailto:sponsors@orlandocodecamp.com">sponsors@orlandocodecamp.com</a> to ask for it.</p>

<p class="text-muted text-sm"><em>We offer discounts with longer payment terms to encourage our sponsors to pay early, which helps with our budgeting. As a non-profit event, we need all payments processed into our bank account ahead of time to buy supplies and pay our vendors on event day or before.</em></p>
{% endif %}

<hr>

<h2>Ready to Sponsor?</h2>

<div class="sponsor-cta-section">
  <p class="text-lg mb-6">We'd love to have your organization as a sponsor for Orlando Code Camp 2027. Reach out to us to get started!</p>

  <div class="info-card info-card-highlight text-center mb-6">
    <h4 class="info-card-title">Email Us</h4>
    <p><a href="mailto:sponsors@orlandocodecamp.com">sponsors@orlandocodecamp.com</a></p>
    <p><a href="{{ sponsor_pdf_url }}" class="btn btn-secondary">Sponsor Information (PDF)</a></p>
  </div>

  <p class="text-muted text-sm">Orlando Code Camp, Inc. is a 501(c)(3) non-profit organization. Our IRS determination letter is available on request.</p>
</div>

</div>

{% if site.show_sponsor_pricing %}
<script src="{{ '/assets/js/sponsor-deadlines.js' | relative_url }}"></script>
{% endif %}
