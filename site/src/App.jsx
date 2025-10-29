function Product({ className, imageSrc, title }) {
  return (
    <div className={className} data-name="Product">
      <div className="h-[250px] md:h-[365px] relative rounded-[9px] shrink-0 w-full" data-name="Image">
        <img
          alt={title}
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-[9px] size-full"
          src={imageSrc}
        />
      </div>
      <div className="flex gap-[22px] items-center relative shrink-0 w-full mt-4">
        <p className="flex-1 font-semibold leading-[28px] md:leading-[35px] text-[#363940] text-[18px] md:text-[21px] tracking-[1px] uppercase">
          {title}
        </p>
        <div className="overflow-hidden relative shrink-0 size-[37px]" data-name="Arrow Circle Right">
          <div className="absolute inset-[29.19%_29.17%]">
            <img alt="" className="block max-w-none size-full" src="/assets/a07bab50118d7d22895efe809307f08f3834269d.svg" />
          </div>
          <div className="absolute inset-[8.333%]">
            <img alt="" className="block max-w-none size-full" src="/assets/9edcf46d50d092fde0c1863ec5b14708699e49e7.svg" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Column({ value, label }) {
  return (
    <div className="flex flex-col gap-[8px] items-start w-full md:w-[172px]" data-name="Column">
      <p className="font-bold leading-[35px] md:leading-[43px] text-[#343434] text-[32px] md:text-[40px]">
        {value}
      </p>
      <p className="font-medium leading-[20px] md:leading-[25px] text-[#676767] text-[14px] md:text-[16px] tracking-[1px] uppercase">
        {label}
      </p>
    </div>
  );
}

function Feature({ icon, title, description }) {
  return (
    <div className="box-border flex flex-col gap-[18px] items-start overflow-hidden p-[24px] rounded-[8px] shadow-[0px_18px_58px_16px_rgba(0,0,0,0.06)] shrink-0 w-full md:w-[259px]" data-name="Feature">
      <div className="overflow-hidden relative shrink-0 size-[37px]">
        <img alt="" className="block max-w-none size-full" src={icon} />
      </div>
      <div className="flex flex-col gap-[10px] items-start">
        <p className="font-bold leading-[22px] text-[#363940] text-[22px]">
          {title}
        </p>
        <p className="font-medium leading-[24px] text-[#999999] text-[14px]">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const services = [
    {
      imageSrc: "/assets/6bdc0025f8c0f52e069d158b1a306c20ce2f2eb1.png",
      title: "IPDC SAVING SCHEMES"
    },
    {
      imageSrc: "/assets/0597accf113e42d34d81d30234d96d13f19e5490.png",
      title: "IPDC Personal loan"
    },
    {
      imageSrc: "/assets/e0584cb53ee9facce014176137505429dc15e1fa.png",
      title: "IPDC Deposit schemes"
    },
    {
      imageSrc: "/assets/c1c9ec186c92d81b9bf94f4898cdfcdea529a5f8.png",
      title: "IPDC auto loan"
    }
  ];

  const features = [
    {
      icon: "/assets/886a9fecf2d4bd0faa6c4546cdb3b9f1dfed4582.svg",
      title: "Integrity",
      description: "Displaying the highest level of Integrity in the way we conduct our business"
    },
    {
      icon: "/assets/82cb04ec7b85ae6e22e181e07fca4a336e211c97.svg",
      title: "Demonstrate",
      description: "Demonstrating a strong Will to Win in the market place"
    },
    {
      icon: "/assets/6393995623ed792c91fba77eba922b322361929e.svg",
      title: "Diversity",
      description: "Promoting Diversity in the work place and community"
    },
    {
      icon: "/assets/890821ca996de7b354ac630ff0e5114dd7d56dc2.svg",
      title: "Teamwork",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A semper aenean id pen"
    },
    {
      icon: "/assets/886a9fecf2d4bd0faa6c4546cdb3b9f1dfed4582.svg",
      title: "Collaboration",
      description: "Displaying the highest level of Integrity in the way we conduct our business"
    },
    {
      icon: "/assets/8df1dfdca872860b295c63a4e60196e65544cae9.svg",
      title: "Technology",
      description: "Harnessing the power of Technology to deliver better customer experience"
    },
    {
      icon: "/assets/5cf805117a4995e3fab522b62fd0bb9be7d72e16.svg",
      title: "Corporate",
      description: "Setting the standard for the best Corporate Citizenship in the communities we work"
    },
    {
      icon: "/assets/926d0b20c11bebef70dd64f24af04d1d58e46ebf.svg",
      title: "Digital",
      description: "Setting the standard for the best Corporate Citizenship in the communities we work"
    }
  ];

  return (
    <div className="bg-white relative w-full overflow-x-hidden" data-name="Home">
      {/* Hero Section */}
      <div className="relative h-[500px] md:h-[600px] lg:h-[682px]">
        {/* Pink Background */}
        <div className="absolute bg-[#ffeaf5] h-full right-0 top-0 w-full lg:w-[710px]">
          {/* Hero Image */}
          <div className="absolute hidden lg:flex h-[654px] items-center justify-center left-[-173px] top-[114px] w-[905px]">
            <div className="flex-none rotate-180 scale-y-[-100%]">
              <div className="h-[654px] relative w-[905px]">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img
                    alt="Hero"
                    className="absolute h-full left-[-0.01%] max-w-none top-0 w-[100.01%]"
                    src="/assets/e1b5ff14e9aedf1e8d2461703846da16ad93c573.png"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Hero Image */}
          <div className="lg:hidden absolute inset-0 flex items-center justify-center">
            <img
              alt="Hero"
              className="w-full h-full object-cover rotate-180 scale-y-[-100%]"
              src="/assets/e1b5ff14e9aedf1e8d2461703846da16ad93c573.png"
            />
          </div>

          {/* Floating Badges - Hidden on mobile */}
          <div className="hidden lg:block absolute bg-white box-border flex gap-[19px] h-[71px] items-center left-[447px] px-[27px] py-0 rounded-[56px] shadow-[4px_4px_58px_0px_rgba(0,0,0,0.12)] top-[256px]">
            <div className="overflow-hidden relative shrink-0 size-[30.65px]">
              <div className="absolute inset-[8.23%_12.5%_8.33%_12.5%]">
                <img alt="" className="block max-w-none size-full" src="/assets/b9906cf9006764870428913103161b9e31b1e15a.svg" />
              </div>
            </div>
            <p className="font-bold leading-[22px] text-[#343434] text-[18px] whitespace-nowrap">
              Home Loan
            </p>
          </div>

          <div className="hidden lg:block absolute bg-white box-border flex gap-[19px] h-[71px] items-center left-[-71px] px-[27px] py-0 rounded-[55px] shadow-[4px_4px_58px_0px_rgba(0,0,0,0.12)] top-[144px]">
            <div className="overflow-hidden relative shrink-0 size-[30.65px]">
              <div className="absolute inset-[18.75%_8.33%]">
                <img alt="" className="block max-w-none size-full" src="/assets/c14d959731b09c0e63e274986f6ffd36d0ff4295.svg" />
              </div>
            </div>
            <p className="font-bold leading-[22px] text-[#343434] text-[18px] whitespace-nowrap">
              Car Loans
            </p>
          </div>
        </div>

        {/* Logo */}
        <div className="absolute h-[40px] md:h-[53px] left-4 md:left-[135px] top-[20px] md:top-[27px] w-[82px] md:w-[109px] z-10">
          <img
            alt="IPDC Logo"
            className="w-full h-full object-contain"
            src="/assets/022c1b07ca1505deb37d99f8e891313a766d8db6.png"
          />
        </div>

        {/* Navigation */}
        <div className="absolute hidden lg:flex items-center justify-between left-[calc(16.667%+100px)] top-[41px] w-[823px] z-10">
          <div className="flex font-semibold items-center justify-between leading-[20px] text-[#010101] text-[12px] tracking-[2px] uppercase w-[620px]">
            <p>Retail</p>
            <p>SME</p>
            <p>Corporate</p>
            <p>About Us</p>
            <p>Covid 19</p>
            <p>Campgains</p>
          </div>
          <div className="overflow-hidden relative shrink-0 size-[24px]">
            <div className="absolute inset-[8.25%_8.37%_8.43%_8.25%]">
              <img alt="Search" className="block max-w-none size-full" src="/assets/ecc43e989f0d8d82e615c071d53c211d015ba5b3.svg" />
            </div>
          </div>
        </div>

        {/* iSERVICE Button */}
        <div className="absolute bg-[#ed017f] box-border flex gap-[10px] items-start px-[16px] md:px-[20px] py-[6px] md:py-[8px] right-4 md:right-[136px] rounded-[4px] top-[20px] md:top-[35px] z-10">
          <p className="font-medium leading-[20px] text-[10px] md:text-[12px] text-center text-white tracking-[2px]">
            iSERVICE
          </p>
        </div>

        {/* Hero Text */}
        <div className="absolute font-black leading-[48px] md:leading-[60px] lg:leading-[68px] left-4 md:left-[135px] text-[#010101] text-[42px] md:text-[56px] lg:text-[63px] top-[120px] md:top-[180px] lg:top-[222px] z-10">
          <p className="mb-0">Chase Your</p>
          <p>Dream with us</p>
        </div>

        <p className="absolute font-medium leading-[20px] md:leading-[22px] left-4 md:left-[135px] text-[#676767] text-[14px] md:text-[16px] top-[260px] md:top-[340px] lg:top-[381px] w-[90%] md:w-[380px] z-10">
          The harder you work for something, the greater you'll feel when you achieve it.
        </p>

        {/* CTA Buttons */}
        <div className="absolute flex flex-col md:flex-row gap-[12px] md:gap-[20px] items-start left-4 md:left-[135px] top-[340px] md:top-[420px] lg:top-[463px] z-10">
          <button className="bg-[#ed017f] h-[40px] md:h-[46px] px-[20px] md:px-[24px] rounded-[4px]">
            <p className="font-semibold leading-[20px] text-[11px] md:text-[12px] text-center text-white tracking-[2px] uppercase">
              Apply Online
            </p>
          </button>
          <button className="border border-[#ed017f] border-solid box-border px-[20px] py-[10px] md:py-[13px] rounded-[4px]">
            <p className="font-semibold leading-[20px] text-[#ed017f] text-[11px] md:text-[12px] text-center tracking-[2px] uppercase whitespace-nowrap">
              Loan Calculator
            </p>
          </button>
        </div>

        {/* Contact Info & Social */}
        <div className="absolute hidden md:flex items-center justify-between left-4 md:left-[135px] bottom-[20px] lg:bottom-[calc(682px-694px)] w-[90%] md:w-[265px] z-10">
          <div className="flex gap-[11px] items-center rounded-[15px]">
            <div className="overflow-hidden relative shrink-0 size-[24px]">
              <div className="absolute inset-[8.5%_8.71%_8.71%_8.26%]">
                <img alt="Phone" className="block max-w-none size-full" src="/assets/a69d5aaf6ed7e974501b212d8e8638aa38ffb39c.svg" />
              </div>
            </div>
            <p className="font-semibold leading-[22px] text-[#010101] text-[17px] text-center tracking-[1px]">
              16519
            </p>
          </div>

          <div className="flex h-full items-center justify-center">
            <div className="h-[24px] w-[1px] bg-gray-300" />
          </div>

          <div className="flex gap-[16px] items-start">
            <div className="overflow-hidden relative shrink-0 size-[24px]">
              <div className="absolute inset-[8.33%_29.17%_8.33%_27.54%]">
                <img alt="Facebook" className="block max-w-none size-full" src="/assets/d446c37c10753e4c01ea72e88a077cd08912732c.svg" />
              </div>
            </div>
            <div className="overflow-hidden relative shrink-0 size-[24px]">
              <div className="absolute inset-[17.74%_4.15%_17.8%_4.13%]">
                <img alt="YouTube" className="block max-w-none size-full" src="/assets/01de2820805d6f8b1f1c7cd893022456b1ded9d8.svg" />
              </div>
            </div>
            <div className="overflow-hidden relative shrink-0 size-[24px]">
              <div className="absolute inset-[8.33%_8.58%]">
                <img alt="LinkedIn" className="block max-w-none size-full" src="/assets/511393c768c477dbc2714bfb691705591295c7c2.svg" />
              </div>
            </div>
            <div className="overflow-hidden relative shrink-0 size-[24px]">
              <div className="absolute inset-[8.333%]">
                <img alt="Instagram" className="block max-w-none size-full" src="/assets/baba2110969d3bbd2bc3284ae07e23be887c7661.svg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Creating Extraordinary Customer Experience Section */}
      <div className="overflow-hidden px-4 md:px-[60px] lg:px-[135px] py-[60px] md:py-[80px] lg:py-[100px]">
        <p className="font-bold leading-[32px] md:leading-[43px] text-[#343434] text-[28px] md:text-[36px] text-center mb-[16px] md:mb-[22px]">
          Creating Extraordinary Customer Experience
        </p>
        <p className="font-medium leading-[20px] md:leading-[22px] text-[#999999] text-[14px] md:text-[16px] text-center mb-[60px] md:mb-[100px] lg:mb-[120px] mx-auto max-w-[660px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam bibendum eget morbi dignissim eu pharetra consequat montes, sagittis.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px] md:gap-[40px] lg:gap-0 lg:flex lg:items-start lg:justify-between mb-[30px] md:mb-[55px]">
          {features.slice(0, 4).map((feature, index) => (
            <Feature key={index} {...feature} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px] md:gap-[40px] lg:gap-0 lg:flex lg:items-start lg:justify-between">
          {features.slice(4).map((feature, index) => (
            <Feature key={index} {...feature} />
          ))}
        </div>
      </div>

      {/* Business Partners Section */}
      <div className="bg-[rgba(252,224,239,0.2)] min-h-[300px] md:min-h-[400px] lg:h-[449px] overflow-hidden relative py-[60px] md:py-[78px]">
        <p className="font-medium leading-normal text-[#343434] text-[20px] md:text-[23px] text-center tracking-[2.1px] mb-[60px] md:mb-[111px]">
          BUSINESS PARTNERS
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[30px] md:gap-0 md:flex items-center justify-between px-4 md:px-[60px] lg:px-[135px]">
          <div className="h-[80px] md:h-[110.36px] overflow-hidden w-full md:w-[185.71px]">
            <img
              alt="Partner"
              className="w-full h-full object-contain"
              src="/assets/9ba41e367456fd050443e5f411d741796c6cfab6.png"
            />
          </div>
          <div className="h-[80px] md:h-[110.36px] overflow-hidden w-full md:w-[185.71px]">
            <img
              alt="Partner"
              className="w-full h-full object-contain"
              src="/assets/8a0b6b59672ecfa8067c4d91601da2aa93daee16.png"
            />
          </div>
          <div className="h-[80px] md:h-[110.36px] overflow-hidden w-full md:w-[185.71px]">
            <img
              alt="Partner"
              className="w-full h-full object-contain"
              src="/assets/ce1151fb9ed0a6a4afc1270096cd49a5d8cb27ae.png"
            />
          </div>
          <div className="h-[80px] md:h-[110.36px] overflow-hidden w-full md:w-[185.71px]">
            <img
              alt="Partner"
              className="w-full h-full object-contain"
              src="/assets/84a2330e6dbcd47fbb058b6e9f4f47179cbf80a7.png"
            />
          </div>
        </div>
      </div>

      {/* IPDC at a Glance Section */}
      <div className="min-h-[500px] lg:h-[610px] relative overflow-hidden flex flex-col lg:flex-row">
        <div className="w-full lg:w-[42.92%] h-[300px] lg:h-full">
          <img
            alt="IPDC"
            className="w-full h-full object-cover"
            src="/assets/3ca4befaf6e9b2b905d7f8e26c20873a29e90cf3.png"
          />
        </div>
        <div className="flex flex-col gap-[30px] md:gap-[44px] items-start px-4 md:px-[60px] lg:px-0 lg:ml-[50px] xl:ml-[100px] py-[60px] lg:py-[140px]">
          <div className="flex flex-col gap-[10px] items-start">
            <p className="font-bold leading-[32px] md:leading-[38px] text-[#343434] text-[28px] md:text-[32px] max-w-[352px]">
              IPDC AT A GLANCE
            </p>
            <p className="font-medium leading-[24px] md:leading-[29px] text-[#676767] text-[14px] md:text-[16px] max-w-[90%] lg:max-w-[460px]">
              IPDC Finance Limited (previously known as "Industrial Promotion and Development Company of Bangladesh Limited") is the first private sector financial institution of the country established in 1981 by a distinguished group of shareholders namely International Finance Corporation (IFC), USA, German Investment and Development Company (DEG), Germany, The Aga Khan Fund for Economic Development (AKFED), Switzerland, Commonwealth Development Corporation (CDC), UK and the Government of Bangladesh
            </p>
          </div>
          <div className="flex gap-[7.25px] items-center cursor-pointer">
            <p className="font-medium leading-[26.583px] text-[#ed017f] text-[18px] md:text-[19.333px]">
              Read More
            </p>
            <div className="overflow-hidden relative shrink-0 size-[29px]">
              <div className="absolute bottom-[24.98%] left-1/4 right-[25.02%] top-[24.98%]">
                <img alt="Arrow" className="block max-w-none size-full" src="/assets/98d2c3ddf458229889cb95c0a6c75f2a7e1a1a5d.svg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Services Section */}
      <div className="bg-[#fef9fc] min-h-[600px] lg:h-[842px] overflow-hidden px-4 md:px-[60px] lg:px-[135px] py-[60px] md:py-[80px] lg:py-[106px]">
        <p className="font-bold leading-[32px] md:leading-[43px] text-[#343434] text-[28px] md:text-[36px] text-center mb-[16px] md:mb-[22px]">
          Our Services
        </p>
        <p className="font-medium leading-[20px] md:leading-[22px] text-[#999999] text-[14px] md:text-[16px] text-center mb-[40px] md:mb-[60px] lg:mb-[85px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Diam, dapibus mattis vel feugiat erat tortor eleifend.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px] md:gap-[40px] lg:gap-[50px]">
          {services.map((service, index) => (
            <Product
              key={index}
              className="flex flex-col gap-[22px] items-start overflow-hidden rounded-[9px] w-full"
              {...service}
            />
          ))}
        </div>
      </div>

      {/* Our Best Results Section */}
      <div className="min-h-[600px] lg:h-[662px] overflow-hidden px-4 md:px-[60px] lg:px-[135px] py-[60px] md:py-[80px] lg:py-[106px]">
        <p className="font-bold leading-[32px] md:leading-[43px] text-[#343434] text-[28px] md:text-[36px] text-center mb-[16px] md:mb-[22px]">
          Our best results for the year
        </p>
        <p className="font-medium leading-[20px] md:leading-[22px] text-[#999999] text-[14px] md:text-[16px] text-center mb-[40px] md:mb-[60px] lg:mb-[85px] mx-auto max-w-[560px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Diam, dapibus mattis vel feugiat erat tortor eleifend.
        </p>

        <div className="flex flex-col gap-[40px] md:gap-[55px]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[20px] md:gap-0 md:flex items-center justify-between">
            <Column value={<><span className="text-[32px] md:text-[40px]">57.6 </span><span className="text-[24px] md:text-[30px]">bn</span></>} label="LOAN PORTFOLIO" />
            <Column value="0.95%" label="CLASSIFIED LOAN PORTFOLIO" />
            <Column value="388.5%" label="CLASSIFIED LOAN Coverage" />
            <Column value={<><span className="text-[32px] md:text-[40px]">50.4 </span><span className="text-[24px] md:text-[30px]">bn</span></>} label="Deposit" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-[20px] md:gap-0 md:flex items-center justify-between">
            <Column value={<><span className="text-[32px] md:text-[40px]">6.1 </span><span className="text-[24px] md:text-[30px]">bn</span></>} label="Shareholders equity" />
            <Column value="18.51%" label="Capital Adequacy Ratio" />
            <Column value={<><span className="text-[32px] md:text-[40px]">8.5 </span><span className="text-[24px] md:text-[30px]">bn</span></>} label="Market Capitalization" />
            <Column value="AAA" label="Credit Rating" />
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-[#fef9fc] min-h-[350px] lg:h-[403px] overflow-hidden flex flex-col items-center justify-center px-4 py-[60px]">
        <p className="font-bold leading-[32px] md:leading-[43px] text-[#343434] text-[28px] md:text-[36px] text-center mb-[16px] md:mb-[22px]">
          Newsletter
        </p>
        <p className="font-medium leading-[20px] md:leading-[22px] text-[#999999] text-[14px] md:text-[16px] text-center mb-[30px] md:mb-[41px] max-w-[410px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget ac quis aliquam arcu lacus.
        </p>

        <div className="flex flex-col md:flex-row gap-[11px] items-stretch md:items-start w-full max-w-[400px]">
          <div className="bg-white border border-[#cccccc] border-solid rounded-[4px] flex-1">
            <div className="box-border flex gap-[10px] items-start overflow-hidden px-[15px] py-[12px]">
              <input
                type="email"
                placeholder="Your email"
                className="font-medium leading-[22px] placeholder:text-[#cccccc] text-[16px] w-full outline-none bg-transparent"
              />
            </div>
          </div>
          <button className="bg-[#ed017f] box-border flex gap-[10px] items-center justify-center px-[24px] py-[13px] rounded-[4px]">
            <p className="font-semibold leading-[20px] text-[12px] text-center text-white tracking-[2px] uppercase">
              Subscribe
            </p>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white px-4 md:px-[60px] lg:px-[135px] py-[40px] md:py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-[40px] md:gap-[30px] mb-[40px]">
          {/* About Column */}
          <div className="overflow-hidden">
            <p className="font-semibold leading-[22px] text-[#010101] text-[18px] mb-[20px] md:mb-[28px]">
              About the company
            </p>
            <p className="font-medium leading-[22px] text-[#676767] text-[14px] mb-[30px] md:mb-[58px]">
              Learn To Love Growth And Change And You Will Be A Success. Microsoft Patch
            </p>
            <div className="flex gap-[16px] items-start">
              <div className="overflow-hidden relative shrink-0 size-[24px]">
                <div className="absolute inset-[8.33%_29.17%_8.33%_27.54%]">
                  <img alt="Facebook" className="block max-w-none size-full" src="/assets/d446c37c10753e4c01ea72e88a077cd08912732c.svg" />
                </div>
              </div>
              <div className="overflow-hidden relative shrink-0 size-[24px]">
                <div className="absolute inset-[17.74%_4.15%_17.8%_4.13%]">
                  <img alt="YouTube" className="block max-w-none size-full" src="/assets/01de2820805d6f8b1f1c7cd893022456b1ded9d8.svg" />
                </div>
              </div>
              <div className="overflow-hidden relative shrink-0 size-[24px]">
                <div className="absolute inset-[8.33%_8.58%]">
                  <img alt="LinkedIn" className="block max-w-none size-full" src="/assets/511393c768c477dbc2714bfb691705591295c7c2.svg" />
                </div>
              </div>
              <div className="overflow-hidden relative shrink-0 size-[24px]">
                <div className="absolute inset-[8.333%]">
                  <img alt="Instagram" className="block max-w-none size-full" src="/assets/baba2110969d3bbd2bc3284ae07e23be887c7661.svg" />
                </div>
              </div>
            </div>
          </div>

          {/* About Links */}
          <div className="leading-[22px]">
            <p className="font-semibold text-[#363940] text-[18px] mb-[20px] md:mb-[42px]">
              About
            </p>
            <div className="font-medium text-[#676767] text-[14px] space-y-[20px] md:space-y-[32px]">
              <p>IPDC at a Glance</p>
              <p>Mission, VIsion & Values</p>
              <p>Corporate Governanace</p>
              <p>Shareholders</p>
              <p>Investor Relations</p>
            </div>
          </div>

          {/* Get Started Links */}
          <div className="leading-[22px]">
            <p className="font-semibold text-[#363940] text-[18px] mb-[20px] md:mb-[42px]">
              Get Started
            </p>
            <div className="font-medium text-[#676767] text-[14px] space-y-[20px] md:space-y-[32px]">
              <p>Career</p>
              <p>Contact Us</p>
              <p>Government Securities</p>
              <p>Examples</p>
              <p>NIS</p>
            </div>
          </div>

          {/* Products Links */}
          <div className="leading-[22px]">
            <p className="font-semibold text-[#363940] text-[18px] mb-[20px] md:mb-[42px]">
              Products
            </p>
            <div className="font-medium text-[#676767] text-[14px] space-y-[20px] md:space-y-[32px]">
              <p>CSR Activities</p>
              <p>Green Banking</p>
              <p>News</p>
              <p>Ongoing Campgain</p>
              <p>Updates</p>
            </div>
          </div>

          {/* Contact */}
          <div className="flex gap-[11px] items-center rounded-[15px]">
            <div className="overflow-hidden relative shrink-0 size-[24px]">
              <div className="absolute inset-[8.5%_8.71%_8.71%_8.26%]">
                <img alt="Phone" className="block max-w-none size-full" src="/assets/a69d5aaf6ed7e974501b212d8e8638aa38ffb39c.svg" />
              </div>
            </div>
            <p className="font-semibold leading-[22px] text-[#010101] text-[17px] text-center tracking-[1px]">
              16519
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
