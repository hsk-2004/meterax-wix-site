#!/usr/bin/env python3
"""Generates the Meterax draft site's pages into ./dist from shared layout + page bodies."""
import os, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC, DIST = os.path.join(ROOT, "src"), os.path.join(ROOT, "dist")
M = "https://static.wixstatic.com/media/"
IMG = {
    "logo": M + "0d3dc7_ad95bca3e4e247998d4aa46af60decb9~mv2.jpg",
    "hero": M + "0d3dc7_a94a432b235a4855a9007fa543c33749~mv2.jpg",
    "refinery": M + "0d3dc7_b5382a15a24b4e19835985957619fb25~mv2.png",
    "plant": M + "0d3dc7_0415864381af4b51900a756588d4f510~mv2.png",
    "engineer": M + "0d3dc7_4a1df74850404669af4389447f37d746~mv2.png",
    "gauges": M + "0d3dc7_311e8cdbde5a492596bb50c138e6ce8f~mv2.jpg",
    "dispenser": M + "0d3dc7_f48770a655894e8485749f989848dbab~mv2.jpg",
    "meter": M + "0d3dc7_9901777513b343dc95457ca8203f5a17~mv2.jpg",
    "oval": M + "0d3dc7_e784e69d8c1e45509c7e3ca23f04d07a~mv2.png",
    "alfons": M + "0d3dc7_58ab0fa7010248249807312aa62d3859~mv2.jpg",
    "ic_turbo": M + "0d3dc7_47482a852e054cbda80d1316149bf3d9~mv2.jpg",
    "ic_drop": M + "0d3dc7_c10582a1b10747a285570dc3dfe44776~mv2.jpg",
    "ic_pump": M + "0d3dc7_ba96a16758284d9b9b0501a65becd761~mv2.jpg",
    "c1": M + "0d3dc7_1f7e4535a9fa4768b62e26a23a4ccaae~mv2.png",
    "c2": M + "0d3dc7_fa48bdf7f615430092eed053a5146101~mv2.jpg",
    "c3": M + "0d3dc7_2d759f860cb941728485093bd9789df9~mv2.jpg",
    "c4": M + "0d3dc7_30a86a099b164728875c67546057ab3f~mv2.png",
    "c5": M + "0d3dc7_cf9a2d11431745d19d690f8590cfa4e9~mv2.png",
    "c6": M + "0d3dc7_a68fa6809292429c83b285512ccd16da~mv2.jpg",
    "c7": M + "0d3dc7_34b9ebfaf71b47d0ada132236fbc1e10~mv2.jpg",
    "c8": M + "0d3dc7_4ee045355d984fe5b3d2710c1435c69d~mv2.png",
}
PHONE, PHONE_TEL = "+91 95976 32911", "+919597632911"
EMAIL = "meteraxenergymeasurement@gmail.com"
NAV = [("index.html", "Home"), ("about.html", "About"), ("brands.html", "Our Brands"),
       ("products.html", "Products"), ("shop.html", "Shop"), ("industries.html", "Industries"),
       ("services.html", "Services"), ("contact.html", "Contact")]


import time
VER = str(int(time.time()))

def layout(file, title, desc, body, scripts=(), image="hero"):
    act = ' class="active"'
    nav = "".join(f'<a href="/{f}"{act if f == file else ""}>{n}</a>' for f, n in NAV)
    js = "".join(f'<script type="module" src="/js/{s}"></script>' for s in ("site.js",) + tuple(scripts))
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{IMG[image]}">
<meta property="og:type" content="website">
<link rel="icon" href="{IMG['logo']}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=IBM+Plex+Sans:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css?v={VER}">
</head>
<body>
<header class="site-header"><div class="wrap">
  <a class="brand" href="/index.html"><img src="{IMG['logo']}" alt="Meterax logo"><span>METERAX<small>MEASUREMENT &amp; ENERGY INTERNATIONAL</small></span></a>
  <nav class="nav" aria-label="Main">{nav}</nav>
  <div class="head-actions">
    <a class="btn btn-primary" href="/contact.html">Get a quote</a>
    <button class="cart-btn" type="button" aria-label="Open cart">Cart <span class="cart-count"></span></button>
    <button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false">☰</button>
  </div>
</div></header>
<main>
{body}
</main>
<footer class="site-footer"><div class="wrap">
  <div class="foot-grid">
    <div><h4>Meterax Measurement and Energy International</h4>
      <p>Precision measurement, control and automation for India's energy and process industries, in partnership with Oval Corporation and Alfons Haar.</p>
      <div class="badges"><span>OIML</span><span>ATEX</span><span>PESO</span></div></div>
    <div><h4>Company</h4><ul><li><a href="/about.html">About us</a></li><li><a href="/brands.html">Our brands</a></li><li><a href="/industries.html">Industries</a></li><li><a href="/services.html">Services</a></li></ul></div>
    <div><h4>Products</h4><ul><li><a href="/products.html">Product catalogue</a></li><li><a href="/shop.html">Shop all</a></li><li><a href="/shop.html?category=flow-meters">Flow meters</a></li><li><a href="/shop.html?category=tank-management">Tank management</a></li><li><a href="/shop.html?category=transfer-systems">Transfer systems</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>Vadodara, Gujarat, India</li><li><a href="tel:{PHONE_TEL}">{PHONE}</a></li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© 2026 Meterax Measurement and Energy International. All rights reserved.</span><span>Precision Measurement · Control · Automation</span></div>
</div></footer>
{js}
</body>
</html>
"""


def page_hero(eyebrow, h1, lead, img):
    return f"""<section class="page-hero"><div class="hero-bg" style="position:absolute;inset:0;background:url('{IMG[img]}') center/cover"></div>
<div class="wrap"><span class="eyebrow">{eyebrow}</span><h1>{h1}</h1><p class="lead">{lead}</p></div></section>"""


CTA = """<section class="section"><div class="wrap"><div class="cta-band">
<div><span class="eyebrow" style="color:#8fdc95">Optimize your operation</span><h2>Talk to a measurement engineer</h2></div>
<div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-primary" href="/contact.html">Get a quote</a><a class="btn btn-light" href="/contact.html?topic=partnership">Enquire about partnerships</a></div>
</div></div></section>"""

PAGES = {}

PAGES["index.html"] = ("Meterax | Precision Flow Measurement & Fuel Transfer Systems, India",
"Meterax brings Oval Corporation flowmeters and Alfons Haar fuel-transfer systems to Indian industry, with local installation, calibration and support.",
f"""<section class="hero"><div class="hero-bg" style="background-image:url('{IMG['hero']}')"></div>
<div class="wrap"><span class="eyebrow">Precision measurement · Control · Automation</span>
<h1>Global measurement technology, engineered for Indian industry</h1>
<p class="lead">Meterax partners with Oval Corporation and Alfons Haar to deliver ultra-precise flow metering, tank management and fuel-transfer systems, backed by on-the-ground engineering support across India.</p>
<div class="hero-actions"><a class="btn btn-primary" href="/shop.html">Explore products</a><a class="btn btn-light" href="/about.html">Learn more about us</a></div>
<div class="stats"><div><b>75+</b><span>years of partner engineering</span></div><div><b>100+</b><span>years of collective team experience</span></div><div><b>Pan-India</b><span>service coverage</span></div></div>
</div></section>

<section class="section"><div class="wrap">
<span class="eyebrow">Global partners</span><h2>Two world leaders. One local partner.</h2>
<div class="grid g2" style="margin-top:32px">
<div class="card partner"><div class="partner-logo"><img src="{IMG['alfons']}" alt="Alfons Haar logo"></div><div><span class="num">01</span><h3>Alfons Haar</h3><p class="desc">A global leader in fuel and liquefied-gas transfer systems. With over 75 years of precision engineering, Alfons Haar provides advanced pumping, dispensing and tank-management equipment for aviation and industrial applications.</p></div></div>
<div class="card partner"><div class="partner-logo"><img src="{IMG['oval']}" alt="Oval Corporation logo"></div><div><span class="num">02</span><h3>OVAL Corporation</h3><p class="desc">A Japanese maker of flowmeters and fluid measurement equipment, known for PD, Coriolis, Vortex, Ultrasonic, turbine and thermal mass meters.</p></div></div>
</div></div></section>

<section class="section soft"><div class="wrap">
<span class="eyebrow">Why Meterax</span><h2>Why choose our solutions?</h2>
<div class="grid g3" style="margin-top:32px">
<div class="card"><div class="icon-dot">◎</div><h3>Precision accuracy</h3><p class="desc">Ultra-precise metering ensuring zero-loss transfer for critical fuels and chemicals.</p></div>
<div class="card"><div class="icon-dot">⛭</div><h3>Rugged durability</h3><p class="desc">Wherever the application calls for a rugged, mechanical PD meter (fuel and chemical dispensing, boiler feedwater, tank management) Oval flowmeters thrive.</p></div>
<div class="card"><div class="icon-dot">✓</div><h3>Local compliance</h3><p class="desc">Meets Indian metrology and energy safety norms.</p><div class="badges"><span>OIML</span><span>ATEX</span><span>PESO</span></div></div>
</div></div></section>

<section class="section"><div class="wrap">
<div class="shop-bar"><div><span class="eyebrow">Featured products</span><h2 style="margin:0">From our catalogue</h2></div><a class="btn btn-outline" href="/shop.html">View all products</a></div>
<div class="products" id="featured"><div class="state" style="grid-column:1/-1">Loading products…</div></div>
</div></section>

<section class="section dark"><div class="wrap">
<span class="eyebrow" style="color:#8fdc95">Industries serving</span><h2>Built for demanding environments</h2>
<div class="grid g3" style="margin-top:32px">
<div><h3>Marketing terminals</h3><p class="lead" style="font-size:1rem">Precision metering for upstream extraction and downstream refining across India's major energy hubs, ensuring loss-prevention and fiscal accuracy.</p></div>
<div><h3>Pipelines</h3><p class="lead" style="font-size:1rem">Advanced flow control and filtration systems for airport hydrant dispensers and refuellers, meeting stringent international safety standards.</p></div>
<div><h3>Petrochemical</h3><p class="lead" style="font-size:1rem">Corrosion-resistant measurement technologies for delicate pharmaceutical batches and aggressive chemical processing environments.</p></div>
</div>
<ul class="tags" style="margin-top:28px"><li>Oil and gas</li><li>Process technology</li><li>Aviation fuelling</li><li>LPG &amp; cryogenics</li></ul>
</div></section>
{CTA}""", ["home.js"], "hero")

PAGES["about.html"] = ("About Meterax | Measurement & Energy Solutions in India",
"Meterax bridges high-end international measurement technology with the operational needs of India's manufacturing and energy sectors.",
f"""{page_hero("Our mission", "We empower Indian industry with precision", "We combine international engineering excellence with responsive, on-the-ground technical support across India to create measurable value for our customers.", "gauges")}
<section class="section"><div class="wrap split">
<div><span class="eyebrow">Who we are</span><h2>Global standards, delivered locally</h2>
<p>METERAX Measurement and Energy International stands at the forefront of the industrial sector as a premier provider of sophisticated measurement products and integrated solutions. We forge strategic alliances with the world's most innovative leaders in measurement, control and automation technology to bring global engineering standards to the Indian subcontinent.</p>
<p>Our mission is to bridge the gap between high-end international technology and the specific operational requirements of India's manufacturing and energy sectors. Our leadership team comprises industry veterans with over a century of collective experience in fluid handling and energy management.</p>
<p>That knowledge lets us move beyond product supply to deliver complex, custom-engineered systems, backed by an agile team of engineers for on-site support and proactive after-sales maintenance.</p></div>
<img src="{IMG['engineer']}" alt="Meterax engineer servicing industrial equipment" loading="lazy"></div></section>
<section class="section soft"><div class="wrap">
<span class="eyebrow">Strategic partners</span><h2>The technology behind Meterax</h2>
<div class="grid g2" style="margin-top:32px">
<div class="card partner"><div class="partner-logo"><img src="{IMG['oval']}" alt="Oval Corporation logo"></div><div><h3>Oval Corporation</h3><p class="desc">A distinguished global leader providing Meterax clients with elite-tier precision flow measurement technology and sophisticated control architecture, engineered for accuracy and reliability across complex fluid management systems.</p></div></div>
<div class="card partner"><div class="partner-logo"><img src="{IMG['alfons']}" alt="Alfons Haar logo"></div><div><h3>Alfons Haar</h3><p class="desc">A strategic German engineering partner providing advanced logistical solutions for fuel transport and refined automated technologies, helping operators across India achieve superior efficiency, safety compliance and sustainability.</p></div></div>
</div></div></section>
{CTA}""", [], "gauges")

PAGES["brands.html"] = ("Our Brands | Alfons Haar & Oval Corporation | Meterax",
"Meterax represents Alfons Haar fuel and liquefied-gas transfer systems and Oval Corporation flowmeters in India.",
f"""{page_hero("Our brands", "World-class partners", "Meterax is the Indian partner for two of the most respected names in fuel handling and flow measurement.", "refinery")}
<section class="section"><div class="wrap split">
<div><div class="partner-logo" style="margin-bottom:20px"><img src="{IMG['alfons']}" alt="Alfons Haar logo"></div>
<h2>Alfons Haar</h2><p>Alfons Haar is a global leader in precision fuel and liquefied-gas transfer systems. With over 75 years of engineering excellence, they provide critical solutions for the aviation and industrial sectors, including advanced pumping, dispensing and tank-management equipment designed for maximum reliability and operational efficiency.</p>
<ul class="tags"><li>Aviation fuelling systems</li><li>Industrial fuel handling</li><li>Liquefied-gas transfer</li></ul></div>
<img src="{IMG['dispenser']}" alt="Fuel dispensing equipment" loading="lazy"></div></section>
<section class="section soft"><div class="wrap split">
<img src="{IMG['meter']}" alt="Industrial flowmeter" loading="lazy">
<div><div class="partner-logo" style="margin-bottom:20px"><img src="{IMG['oval']}" alt="Oval Corporation logo"></div>
<h2>Oval Corporation</h2><p>A global leader in precision flow measurement technology. Oval Corporation delivers advanced solutions including turbine, vortex and mass flowmeters engineered for high-accuracy custody transfer and industrial applications.</p>
<ul class="tags"><li>Turbine flowmeters</li><li>Vortex flowmeters</li><li>Mass flowmeters</li><li>PD meters</li></ul></div></div></section>
{CTA}""", [], "refinery")

catalog = [("c1", "Alfons Haar Flowmeters"), ("c2", "Oval PD Meter"), ("c3", "Oval Vortex"), ("c4", "Alfons Haar PRECIcryo"),
           ("c5", "Alfons Haar PRECIturbo"), ("c6", "Oval Coriolis"), ("c7", "Alfons Haar PRECIfuel"), ("c8", "Alfons Haar PRECIgas")]
cards = "".join(f'<div class="card img-card"><img src="{IMG[k]}" alt="{n}" loading="lazy"><div class="body"><h3>{n}</h3><a class="btn btn-outline" style="padding:8px 18px;font-size:.85rem" href="/contact.html?product={n.replace(" ", "%20")}">Enquire now</a></div></div>' for k, n in catalog)
PAGES["products.html"] = ("Product Catalogue | Meterax",
"Alfons Haar and Oval Corporation product lines available through Meterax: flowmeters, PD meters, vortex and Coriolis meters, and PRECI tanker systems.",
f"""{page_hero("Product catalogue", "Systems and instruments we supply", "Browse the brand product lines we represent, or shop our ready-to-order instruments.", "plant")}
<section class="section"><div class="wrap"><div class="grid g4">{cards}</div>
<div class="cta-band" style="margin-top:56px;background:var(--soft);color:var(--ink)"><div><h2>Looking for ready-to-order instruments?</h2><p class="desc" style="margin:0">Flow meters, tank management and transfer equipment with live pricing.</p></div><a class="btn btn-primary" href="/shop.html">Go to shop</a></div>
</div></section>
<section class="section soft"><div class="wrap"><span class="eyebrow">Downloads</span><h2>Catalogues</h2>
<p class="desc">Full technical catalogues are available on request. Tell us which product line you are interested in and we will send the latest datasheets.</p>
<a class="btn btn-primary" href="/contact.html?topic=catalogue">Request catalogues</a></div></section>""", [], "plant")

PAGES["shop.html"] = ("Shop Flow Meters, Tank Management & Transfer Systems | Meterax",
"Order precision flow meters, tank management instruments and fuel transfer equipment from Meterax.",
f"""{page_hero("Shop", "Instruments &amp; equipment", "Flow meters, tank management and transfer systems, ready to order or quote.", "plant")}
<section class="section"><div class="wrap">
<div class="shop-bar"><div class="chips" id="cats"></div>
<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="note" id="count"></span>
<input class="field" id="search" type="search" placeholder="Search products" aria-label="Search products" style="width:200px">
<select class="field" id="sort" aria-label="Sort" style="width:auto"></select></div></div>
<div class="products" id="grid"></div>
<div style="text-align:center;margin-top:32px"><button class="btn btn-outline" id="more" type="button" hidden>Load more</button></div>
</div></section>
{CTA}""", ["shop.js"], "plant")

PAGES["product.html"] = ("Product | Meterax", "Precision measurement and fuel transfer equipment from Meterax.",
"""<section class="section"><div class="wrap"><div class="pd" id="pd"><div class="state">Loading…</div></div></div></section>""" + CTA,
["product.js"], "plant")

ind = [("ic_drop", "PRECIgas", "An integrated, low-maintenance LPG/rDME metering and automation system that combines accurate Venturi measurement with automated tanker operation, safety controls and real-time data management."),
       ("ic_turbo", "PRECIturbo", "A high-capacity turbine metering system for fuel tankers that combines fast, accurate and contamination-free gravity delivery with automated tanker control."),
       ("ic_pump", "PRECIcryo", "An automated cryogenic tanker delivery system combining precise metering, automated valve and pump control, safety functions and standardized data communication for low-temperature liquid gases."),
       ("ic_drop", "PRECIfuel", "Integrated aircraft refuelling technology that combines accurate fuel metering, automated control, safety interlocks and data connectivity for safer, more efficient refuelling.")]
indc = "".join(f'<div class="card"><img src="{IMG[i]}" alt="" style="width:64px;height:64px;border-radius:12px;margin-bottom:16px;object-fit:cover"><h3>{n}</h3><p class="desc">{d}</p><a href="/contact.html?product={n}">Enquire about {n} →</a></div>' for i, n, d in ind)
PAGES["industries.html"] = ("Industrial Applications | Meterax",
"PRECIgas, PRECIturbo, PRECIcryo and PRECIfuel tanker and refuelling systems for oil & gas, aviation, LPG and cryogenic applications.",
f"""{page_hero("Industrial applications", "Solutions for every transfer", "Automated metering and delivery systems for LPG, fuel, cryogenic gases and aviation.", "refinery")}
<section class="section"><div class="wrap"><div class="grid g2">{indc}</div></div></section>
<section class="section soft"><div class="wrap"><span class="eyebrow">Sectors</span><h2>Industries we serve</h2>
<div class="grid g4" style="margin-top:28px">
<div class="card"><h3>Marketing terminals</h3><p class="desc">Fiscal-accuracy metering and loss prevention.</p></div>
<div class="card"><h3>Pipelines</h3><p class="desc">Flow control and filtration for hydrant systems.</p></div>
<div class="card"><h3>Petrochemical</h3><p class="desc">Corrosion-resistant measurement for aggressive media.</p></div>
<div class="card"><h3>Oil &amp; gas</h3><p class="desc">Upstream to downstream custody transfer.</p></div>
</div></div></section>
{CTA}""", [], "refinery")

svc = [("Installation", "Expert engineering support for the precise setup and integration of fuel-handling and flow measurement systems across India."),
       ("Maintenance", "Comprehensive technical maintenance programs designed to ensure the long-term reliability and precision of your industrial equipment."),
       ("Calibration", "High-precision calibration services for all metering equipment to maintain accuracy and compliance with international standards."),
       ("After-sales", "On-the-ground technical support and responsive service coverage across India to keep your operations running without interruption.")]
svcc = "".join(f'<details class="acc"{" open" if i == 0 else ""}><summary>{n}</summary><p>{d}</p></details>' for i, (n, d) in enumerate(svc))
PAGES["services.html"] = ("Technical Support & Services | Meterax",
"Installation, maintenance, calibration and after-sales support for flow measurement and fuel-handling systems across India.",
f"""{page_hero("Technical support", "Service that keeps you running", "From commissioning to calibration, our engineers support your equipment for its whole life.", "engineer")}
<section class="section"><div class="wrap split"><div>{svcc}</div><img src="{IMG['engineer']}" alt="Engineer calibrating equipment" loading="lazy"></div></section>
{CTA}""", [], "engineer")

PAGES["contact.html"] = ("Contact Meterax | Get a Quote",
"Contact Meterax in Vadodara, Gujarat for quotes, product enquiries and partnerships.",
f"""{page_hero("Contact", "Enquiries? Let us know how we can help", "Send us your requirement and an engineer will get back to you within one business day.", "gauges")}
<section class="section"><div class="wrap split" style="align-items:start">
<form class="form card" id="enquiry">
<div class="row"><div><label for="f-name">Full name*</label><input id="f-name" name="name" required></div><div><label for="f-co">Company*</label><input id="f-co" name="company" required></div></div>
<div class="row"><div><label for="f-email">Email*</label><input id="f-email" name="email" type="email" required></div><div><label for="f-phone">Phone*</label><input id="f-phone" name="phone" type="tel" required></div></div>
<div><label for="f-prod">Product requirement</label><input id="f-prod" name="product"></div>
<div><label for="f-msg">Message*</label><textarea id="f-msg" name="message" required></textarea></div>
<button class="btn btn-primary" type="submit">Submit request</button>
<p class="note" id="f-note">Submitting opens your email app with the details filled in.</p>
</form>
<div><span class="eyebrow">Headquarters</span><h3>Vadodara, Gujarat, India</h3>
<span class="eyebrow" style="margin-top:28px">Direct contact</span>
<p><a href="tel:{PHONE_TEL}" style="font-size:1.2rem;font-weight:600">{PHONE}</a><br><a href="mailto:{EMAIL}">{EMAIL}</a></p>
<p><a class="btn btn-outline" href="https://wa.me/{PHONE_TEL.lstrip('+')}" target="_blank" rel="noopener">Chat on WhatsApp</a></p>
<img src="{IMG['refinery']}" alt="Industrial facility at dusk" style="border-radius:14px;margin-top:24px;max-height:300px;width:100%;object-fit:cover" loading="lazy"></div>
</div></section>""", ["contact.js"], "gauges")


def main():
    if os.path.exists(DIST):
        shutil.rmtree(DIST)
    shutil.copytree(SRC, DIST)
    for f, (title, desc, body, scripts, img) in PAGES.items():
        with open(os.path.join(DIST, f), "w") as fh:
            fh.write(layout(f, title, desc, body, tuple(scripts), img))
    print("built", len(PAGES), "pages")


main()
