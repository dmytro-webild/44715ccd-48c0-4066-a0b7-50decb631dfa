import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import MirrorStage from "@/components/showcase/MirrorStage";
import ShapeMaskZoom from "@/components/animation/ShapeMaskZoom";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="Akshay Jain"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="Akshay Jain"
          title="Big ideas, built to be walked into."
          description="Brand and experiential marketer based in Indore, India. Immersive big ideas for modern brands."
          primaryButton={{
            text: "Walk in",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "Get in touch",
            href: "#contact"
          }}
          scrollLabel="Scroll to explore"
          introDelay={1.7}
        />

        <MirrorStage
          modelSrc="https://storage.googleapis.com/webild/default/models/rev-camera/model.2ff7b8bc68ec.glb"
          tag="00 / 3D SPATIAL PRODUCT"
          title="IMMERSIVE STAGE"
          subtitle="Spatial experiences and virtual expo builds turned into reality"
          glow="#F4A63A"
        >
          <div className="flex gap-4">
            <a href="#gallery" className="btn-primary">
              <span className="btn-label">Explore Stalls</span>
            </a>
            <a href="#contact" className="btn-secondary">
              <span className="btn-label">Get in touch</span>
            </a>
          </div>
        </MirrorStage>

        <ShapeMaskZoom
          shape="star4"
          variant="short"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797575100668-bdu1odyv.jpg?_wi=1"
          imageAlt="Dainik Bhaskar Mega Property Expo Virtual Tour"
          marqueeText="BIG IDEAS, BUILT TO BE WALKED INTO"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="Virtual Expo Stalls"
          title="Immersive brand experiences built to scale"
          items={[
            {
              title: "Bhaskar",
              category: "Virtual Expo Tour",
              description: "Virtual expo tour with 360° walk, missed call text link, avatar, and AI assistant at every stall.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797575100668-bdu1odyv.jpg?_wi=2",
              imageAlt: "Bhaskar"
            },
            {
              title: "Aditya",
              category: "Metaverse Build",
              description: "Metaverse plot walkthrough and 360° panoramas for Metro Greens real estate development.",
              imageSrc: "https://img.b2bpic.net/free-photo/person-showcasing-their-home-via-smartphone_23-2151624951.jpg",
              imageAlt: "Person showcasing their home via smartphone"
            },
            {
              title: "Moira",
              category: "3D AI Experience",
              description: "3D and AI product-education experience for TMT steel, inaugurated by the company director.",
              imageSrc: "https://img.b2bpic.net/free-photo/manager-photovoltaics-factory-sending-worker-repair-malfunctioning-systems_482257-120772.jpg",
              imageAlt: "Manager in photovoltaics factory sending worker to repair malfunctioning systems"
            },
            {
              title: "Rathi",
              category: "Metaverse & Art",
              description: "Metaverse build for Rathi Iron & Steel plus three large cotton bag installations at Phoenix Citadel.",
              imageSrc: "https://img.b2bpic.net/free-photo/architecture-interior-office-building-lobby-hotel-lobby-modern_1417-1305.jpg",
              imageAlt: "architecture interior office building lobby hotel lobby modern"
            },
            {
              title: "V-Guard",
              category: "Retail Displays",
              description: "Retail fan displays for V-Guard and signage execution for Bank of India across four locations.",
              imageSrc: "https://img.b2bpic.net/free-photo/seller-man-mobile-phone-professional-consultant-tech-store-shop-hold-new-smartphone-hand_627829-4967.jpg",
              imageAlt: "Seller man mobile phone professional consultant in tech store or shop hold new smartphone at hand"
            },
            {
              title: "Cavora",
              category: "Canvas Bag Brand",
              description: "Canvas bag brand co-founded with custom product range, Shopify store, eco packaging, and SEO.",
              imageSrc: "https://img.b2bpic.net/free-photo/white-eco-friendly-bags-wooden-background_23-2148289761.jpg",
              imageAlt: "White eco friendly bags on wooden background"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Engagement models"
          title="Spatial & experiential scopes"
          description="Structured project tiers from single booth activations to multi-year corporate rate contracts. Available on request."
          items={[
            {
              title: "Activations",
              description: "Pop-up booths, 360 virtual walkthroughs, and spatial installations.",
              price: "Custom",
              period: "Per Activation",
              specs: [
                {
                  label: "Format",
                  value: "3D stall & 360 tour"
                },
                {
                  label: "Technology",
                  value: "AI assistant & web"
                },
                {
                  label: "Execution",
                  value: "On-site setup"
                },
                {
                  label: "Billing",
                  value: "Project quote"
                }
              ],
              button: {
                text: "Discuss project",
                href: "#contact"
              }
            },
            {
              title: "Retainers",
              description: "Multi-city merchandise, signage, and annual rate contracts.",
              price: "Custom",
              period: "Annual Contract",
              specs: [
                {
                  label: "Format",
                  value: "National coverage"
                },
                {
                  label: "Technology",
                  value: "Digital & offline"
                },
                {
                  label: "Execution",
                  value: "Multi-city delivery"
                },
                {
                  label: "Billing",
                  value: "Annual terms"
                }
              ],
              button: {
                text: "Discuss contract",
                href: "#contact"
              }
            },
            {
              title: "Metaverse",
              description: "Virtual property walkthroughs, 3D panoramas, and digital stalls.",
              price: "Custom",
              period: "Per Build",
              specs: [
                {
                  label: "Format",
                  value: "3D plot walkthrough"
                },
                {
                  label: "Technology",
                  value: "360 panoramas"
                },
                {
                  label: "Execution",
                  value: "Full virtual build"
                },
                {
                  label: "Billing",
                  value: "Fixed build price"
                }
              ],
              button: {
                text: "Discuss virtual",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="Client feedback"
          title="Trusted by brand leaders."
          items={[
            {
              quote: "Akshay turned our virtual expo vision into an interactive stall experience that engaged thousands of visitors seamlessly.",
              name: "Olivia Graham",
              role: "Marketing Director",
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-laptop-sitting-office-suit-waiting-client-preparing-documentation_1258-194491.jpg",
              imageAlt: "Businesswoman working on laptop sitting in office in suit waiting for client preparing documentation"
            },
            {
              quote: "The 3D walkthrough and immersive displays elevated our product campaign and delivered on every execution timeline.",
              name: "Luke Ramirez",
              role: "Retail Experience Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-successful-young-businessman-with-his-arms-crossed-looking-camera_23-2148176207.jpg",
              imageAlt: "Portrait of successful young businessman with his arms crossed looking at camera"
            },
            {
              quote: "Managing corporate rollouts across multiple cities was flawless. His focus on experiential strategy and timing made the difference.",
              name: "Jessica Reid",
              role: "Corporate Brand Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-businesswoman-looking-through-window_1262-1977.jpg",
              imageAlt: "Smiling Businesswoman Looking Through Window"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="03 / ASK ME"
          title="Common questions"
          items={[
            {
              title: "What is your core strength?",
              description: "I bridge global trends with local reality through immersive spatial experiences."
            },
            {
              title: "How do you handle delivery?",
              description: "Timing and delivery are everything; I use automation to focus on strategy and client execution."
            },
            {
              title: "Are contracts available?",
              description: "Yes, I am happy to share contract references on request for qualified leads."
            },
            {
              title: "What scale of clients do you serve?",
              description: "I work with 10+ corporate clients including Kirloskar Brothers, V-Guard, Bank of India, and Bank of Baroda."
            },
            {
              title: "Can you lead team execution?",
              description: "Yes, I have led 9 IIM/IIT interns across complex brand projects and experiential rollouts."
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="METHODOLOGY"
          title="How I work."
          description="AI for speed, focused human effort for strategy and execution."
          items={[
            {
              title: "AI for routine",
              description: "I use Claude and GPT for repeatable work so my time goes to strategy, clients and execution."
            },
            {
              title: "Timing & delivery",
              description: "Timing and delivery matter for every physical installation and brand experience."
            },
            {
              title: "Strategic focus",
              description: "High-value focus on clients, creative direction, and flawless project execution."
            },
            {
              title: "Execution first",
              description: "Translating bold concepts into operational physical and digital setups on time."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Let's build something worth remembering."
          fields={[
            {
              name: "name",
              label: "Your name",
              placeholder: "Enter your name",
              required: true
            },
            {
              name: "email",
              label: "Email address",
              type: "email",
              placeholder: "hello@example.com",
              required: true
            },
            {
              name: "phone",
              label: "Phone number",
              type: "tel",
              placeholder: "+91 62321 11243"
            },
            {
              name: "message",
              label: "Project details",
              type: "textarea",
              placeholder: "Tell me about the experience you want to build",
              required: true
            }
          ]}
          servicesLabel="Project type"
          services={[
            "Experiential",
            "Virtual Tours",
            "Brand Activation",
            "Retail Display"
          ]}
          button={{
            text: "Send message"
          }}
          successText="Message sent. I will get back to you shortly."
          sendingText="Sending message..."
          errorText="Something went wrong. Please email directly."
        />
      </div>
    </>
  );
}
