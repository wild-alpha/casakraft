import Image from "next/image";

const VHeroSection = () => {
  const suggestions = [
    {
    title: "Your Ultimate Guide to Villa and Home Renovation in Dubai",
    age: "April 22, 2026",
    image: "/images/Villa and Home Renovation in Dubai.png",
    link: "/your-ultimate-guide-to-villa-and-home-renovation-in-dubai", // Most Relevant (Renovation to Company)
  }, 
    {
    title: "Revitalize Your Space – Expert Villa Painting Services",
    age: "April 10, 2026",
    image: "/images/Villa Painting Services in Dubai.png",
    link: "/revitalize-your-space-expert-home-and-villa-painting-services-in-dubai", // High relevance
  },
  {
    title: "Kitchen Interior Design Ideas in Dubai",
    age: "April 1, 2026",
    image: "/images/luxury-kitchen-interior-design-in-dubai.png",
    link: "/kitchen-interior-design-in-dubai", // Specific room renovation
  },
  {
    title: "Modern Apartment Interior Design in Dubai",
    age: "January 24, 2026",
    image: "/images/modern-apartment-interior-dubai.png",
    link: "/modern-apartment-interior-design", // Specific room renovation
  },
   
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-white mt-20">
      {/* Responsive layout: blog on left, sidebar on right for desktop */}
      <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-8">
        {/* Blog Content */}
        <div>
          <div className="text-sm mb-4 text-[#b49a55]">
            <p>Mar 17, 2026 • No Comments</p>
          </div>

          <h1 className=" text-[#b49a55] text-3xl font-conthrax leading-tight py-5 ">
           Bedroom Interior Design Trends In Dubai
          </h1>
         <div className=" text-sm leading-relaxed font-play">
             <p> Dubai, which is famous for innovation, sophistication and architectural excellence , bedroom interior design is changing at a rapid pace. Residents are no longer content with basic designs and common furniture in their bedrooms .The <b className="text-[#b49a55]"><a href="https://casakraftinteriors.ae/bedroom-interior-design-trends">latest bedroom interior design trends</a></b> for 2026 are a mix of style and practicality. The luxury homes in Dubai are now adopting unique bedroom interior designs in Dubai that emphasize modern style, quality and sophistication.The luxury bedroom interior design is characterized by elegance, smart technology, sustainability and bespoke design elements.</p> <br />
          </div>
          <div className="space-y-6">
            <Image
              src="/images/The Future of Bedroom Interior Design in Dubai.png" 
             
              alt="Modern apartment Room interior Design Dubai"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
            <div className=" text-sm leading-relaxed font-play">
            <p>
             Whether it is a modern bedroom , master bedroom in Dubai  or small modern luxury bedroom design, the trends for 2026 are centered on developing private retreats that are luxurious and functional.The best interior designers in Dubai such as <b className="text-[#b49a55]"><a href="https://casakraftinteriors.ae/">Casa Kraft Interior Design & renovation </a></b>are experts in designing modern bedroom interiors that feature natural finishes, warm colors and a well planned layout to convert a master bedroom into a beautiful space.
            </p>
            <h2 class="text-[#b49a55] text-2xl font-conthrax leading-tight py-5">Modern Bedroom Interior Design Trends</h2>
            <p> The Modern bedroom is no longer a sleeping space. It is a personal retreat that is designed for relaxation, privacy and self expression. Luxury bedroom interiors are a combination of luxury bedroom design elements, smart technology and sustainable bedroom interiors and luxurious materials with premium finishes that create spaces that are both elegant and functional.
 </p>
          </div>
            <Image
              src="/images/Modern Bedroom Interior Design Trends for 2026.png"
              alt="Modern Laundry Room Design 2"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>
          <h3 class="text-[#b49a55] text-lg font-conthrax leading-tight py-5">Refined Neutral Colors and Warm Tones</h3>
          <p className="text-sm">
            One of the most demanding bedroom interior design trends for 2026 is  the assimilation of sophisticated shades of neutrals or warm shades that provide a soothing atmosphere within the bedroom. This soothing atmosphere within the bedroom can be achieved by using soft shades of beige and grey with various textures. The importance of using simple yet elegant shades that provide a spacious atmosphere and a comfortable bedroom by expert interior designers in Dubai.
          </p>
           <h3 class="text-[#b49a55] text-lg font-conthrax leading-tight py-5">Sculptural and Low Profile Furniture</h3>
           <p className="text-sm">Contemporary bedroom interior design focuses on sculptured furniture and low profile furniture that provide elegance to the room without cluttering it. Upholstered bed frames, curved seating and minimalist bed frames are all used to keep the room clean and organized. Custom built furniture and seating corners are also used in master bedrooms, providing both comfort and design.</p> <br />
            <Image
              src="/images/Contemporary bedroom interior design sculpture.png"
              alt="Modern Laundry Room Design 2"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
           <h3 class="text-[#b49a55] text-lg font-conthrax leading-tight py-5"> Textured Walls and Custom Headboards</h3>
          <p className="text-sm">Textured wall panels and bespoke headboards are fast becoming hallmarks in luxury bedrooms. Such design elements provide visual interest while keeping luxury at its core. Various textures, soft materials, matte finishes and connection points with walk in wardrobes are all part of this.</p>

        <div className=" text-sm leading-relaxed font-play">
          
            <h2 class="text-[#b49a55] text-2xl font-conthrax leading-tight py-5">Complete Bedroom Interior Design Services in Dubai</h2>
            <p className="text-sm"> To develop a bedroom with a unified look, it is not sufficient to simply follow the latest trends, as a holistic approach to design is required. Our Expert firm  provides a range of services, from furniture to wardrobe design, to ensure that all components of a bedroom are geared toward a luxurious look.</p> <br />
             <Image
              src="/images/Complete Bedroom Interior Design Services in Dubai.png"
              alt="Modern Laundry Room Design 2"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>
         <h3 class="text-[#b49a55] text-lg font-conthrax leading-tight py-5">Bespoke Master Bedroom Design </h3>
         <p className="text-sm">For luxury homes in Dubai, a new trend in bedroom design in Dubai is to provide bespoke bedroom design to create a space that reflects the individual’s lifestyle. Casa Kraft Interior Design & renovation  provide a range of services, from master bedroom design to wardrobe design, to create a space that is modern, elegant and functional.</p>
         <h3 class="text-[#b49a55] text-lg font-conthrax leading-tight py-5"> Creating a Modern Bedroom Retreat</h3>
         <p className="text-sm">Today, modern bedrooms are retreats within the home designed not only for comfort but also for style. The use of seating corners, storage and walk-in closets enables a sense of organization and tranquility.With the addition of soft rugs, lighting and  natural materials, our bespoke concepts create a luxurious retreat for the master bedroom.</p>
             <div className=" text-sm leading-relaxed font-play">
          
            <h2 class="text-[#b49a55] text-2xl font-conthrax leading-tight py-5">
              High-End Features in Luxury Bedroom Interior Design
            </h2>
            <p className="text-sm"> In addition to aesthetics, luxurious bedrooms are also defined by functional design. Furniture, lighting and all aspects of design play a role in creating a luxurious bedroom.</p> <br />
            <Image
              src="/images/High-End Features in Luxury Bedroom Interior Design.png"
              alt="Modern Laundry Room Design 2"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>
            <h3 class="text-[#b49a55] text-lg font-conthrax leading-tight py-5">Furniture and Layout Concepts</h3>
            <p className="text-sm">Current interior design trends for bedrooms include the use of sculptural furniture, low profile furniture and custom headboards. Our Designers carefully plan the layout of the space to maintain a balance and to optimize the space.</p>

             <h3 class="text-[#b49a55] text-lg font-conthrax leading-tight py-5"> Lighting and Atmosphere</h3>
             <p className="text-sm">Lighting is an essential component in modern interior bedroom designs. Layered lighting, including bedside lamps, pendant lights and ambient lighting helps to enhance texture and materials, resulting in a serene bedroom ambiance.</p> <br />
            <Image 
              src="/images/Lighting and Atmosphere in bedroom interior dubai.png"
              alt="Modern Laundry Room Design 2"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
              <h4 class="text-[#b49a55] text-lg font-conthrax leading-tight py-5"> Personalized Interior Details</h4>
              <p className="text-sm">Luxurious bedrooms may also be designed with tailored features, including custom made wardrobes, decorative panels and storage systems. This gives bedrooms individuality while retaining modernity and luxury.</p>
             <div className=" text-sm leading-relaxed font-play">
          
            <h2 class="text-[#b49a55] text-2xl font-conthrax leading-tight py-5">
              Summing Up
            </h2>
            <p className="text-sm"> The bedroom interior design trends as for 2026 prioritize the need for an elegant, comfortable and functional look in the design of the rooms. Bedrooms are designed to ensure luxury and comfort using the latest interior design trends. With the expertise of Casa Kraft Interior Design & renovation, people in Dubai can now create a haven of their own in their master bedrooms using the latest interior design trends for bedrooms</p>
           
          </div>
          
          <div className=" text-sm leading-relaxed font-play">
          
            <h2 class="text-[#b49a55] text-2xl font-conthrax leading-tight py-5">
            FAQs - Bedroom Interior Design Trends in Dubai
            </h2>
            <h3 class="text-[#b49a55] text-sm font-conthrax leading-tight py-5">
              1- What are the top bedroom interior design trends for 2026?
            </h3>
            <p>
           Some popular trends include a neutral color palette, layered textures, sculptural furniture, bespoke headboards and a lack of visual clutter which result in a serene and elegant look
            </p>

            <h3 class="text-[#b49a55] text-sm font-conthrax leading-tight py-5">
             2- How can I create a luxury bedroom retreat?
            </h3>
            <p>
            Focus on comfortable furniture, warm lighting, soft rugs and functional storage solutions to achieve a relaxing and stylish bedroom.
            </p>

            <h3 class="text-[#b49a55] text-sm font-conthrax leading-tight py-5">
             3- Can master bedrooms be customized?
            </h3>
            <p>
             Yes. Bespoke bedroom design in Dubai allows homeowners to personalize furniture, lighting and layouts according to individual preferences.
            </p>

            <h3 class="text-[#b49a55] text-sm font-conthrax leading-tight py-5">
             4- Who provides modern bedroom interior design services in Dubai?
            </h3>
            <p>
             Professional firms like Casa Kraft Interior Design & renovation provide complete solutions including bedroom layouts, custom furniture, wardrobe design and lighting concepts.
            </p>

             <h3 class="text-[#b49a55] text-sm font-conthrax leading-tight py-5">
             5- What makes a master bedroom luxurious in 2026?
            </h3>
            <p>
           Luxury is defined by custom headboards, layered lighting, premium materials, walk in wardrobes and refined interior styling.</p>
          </div>
          
          
          {/* Sidebar (Mobile View) */}
          <div className="mt-12 md:hidden">
            <Sidebar suggestions={suggestions} />
          </div>
        </div>

        {/* Sidebar (Desktop View) */}
        <div className="hidden md:block">
          <Sidebar suggestions={suggestions} />
        </div>
      </div>
    </div>
  );
};

// Sidebar component
const Sidebar = ({ suggestions }) => (
  <div>
    <h3 className="text-xl font-conthrax mb-4 mt-16 text-[#b49a55]">You might also like</h3>
    <ul className="space-y-4">
      {suggestions.map((post, index) => (
        <li key={index} className="flex space-x-4">
          <a href={post.link} className="flex space-x-4 cursor-pointer">
            <div className="w-20 h-16 rounded-md overflow-hidden flex-shrink-0">
              <Image 
                src={post.image} 
                alt={post.title} 
                width={80} 
                height={64} 
                className="w-full h-full object-cover" 
              />
              </div>
              </a>
         
          <div>
            <p className="text-sm font-play">{post.title}</p>
            <p className="text-xs text-[#b49a55]">{post.age}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default VHeroSection;
