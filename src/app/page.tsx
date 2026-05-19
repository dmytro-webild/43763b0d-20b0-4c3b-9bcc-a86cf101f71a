"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, ShoppingBag, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="العزب"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="خطوتك نحو الأناقة"
      description="نقدم تشكيلة حصرية من الأحذية الفاخرة لكل أفراد العائلة."
      leftCarouselItems={[
        {
          imageSrc: "https://pixabay.com/get/g6ab8ed0667fe7c01fd7082587c111926787088933d346514b8b1f4292cce1c2b94c7e2d59bb39717567ed14c820eaa046b77879d71945b350b259a833d70381c_1280.jpg?_wi=1",
          imageAlt: "Hero 1",
        },
        {
          imageSrc: "https://pixabay.com/get/gfd5bb9fd4c4e06c1cd5edcbf5ae35ba869a712be458d491d004ac2c3fddb4f8d9feb522e098e282ef88a89a6b21bd650c009ecd3a8fe07712f6130d0035b7077_1280.jpg?_wi=1",
          imageAlt: "Hero 2",
        },
        {
          imageSrc: "https://pixabay.com/get/gf0af8510440f8c6b381583b2a959c9eea6aee324ee3ada0d333010950152d318b0bf76f690c931dfd529574ab58a4c8cf738c67469256c561d76394f3569fd99_1280.jpg",
          imageAlt: "Hero 3",
        },
        {
          imageSrc: "https://pixabay.com/get/gd838c62de95daecc0e08c0f16b47b22178f3192f37b78d17c47a9e27cc7cd137100956ce103efe441f9fb5439249709781ee144ffa8e6f50e17f1f3346dee992_1280.jpg",
          imageAlt: "Hero 4",
        },
        {
          imageSrc: "https://pixabay.com/get/gc13cf842d9cf40b37ec6bbe83572f6fbac0128973219ed6929028dda5b2469c971d38ac03edd7c968a1139188441be31_1280.jpg",
          imageAlt: "Hero 5",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "https://pixabay.com/get/gacbef9c3cbcf83d0bd13973f9d696b02a670eddcd34e0609330843a29cbc3254be637da5162f3b663d574c7cc6ab2aaa6eb468e0728bf2f212789faef5cdef93_1280.jpg",
          imageAlt: "Hero 6",
        },
        {
          imageSrc: "https://pixabay.com/get/g3519989158b9437e30f3ca047a6e0068c78d7e9bfc7da4cc8786956064a47fb095b3674ff5c60cad17577c8cead160e2a26db595e391bb9ec7ecbaa37f282f35_1280.jpg",
          imageAlt: "Hero 7",
        },
        {
          imageSrc: "https://pixabay.com/get/gc88f56da1d2d560d03d52d8dea452ecafb7aba9cb0b1094d1aa4fae4ea8fbee00fd525317ad9e0562d35f41441b1982603f3105431e2cd083e4226ebee4d5619_1280.jpg",
          imageAlt: "Hero 8",
        },
        {
          imageSrc: "https://pixabay.com/get/g7dabae08fa7cb8df77a11fce61df3d0be28a13cc298131069c53f4d730f78a3a501a28722a447d14e449ce6750784a5daa031497deb06b5f735362e3ab633335_1280.jpg",
          imageAlt: "Hero 9",
        },
        {
          imageSrc: "https://pixabay.com/get/g711176a249bd3f82909cefdc1f27595b0b0faf633b1d764bb8c120450c7dd5828c536854b72e4bc7f7c3acc3173eef2bf86393e4f5d4b8655307c4472ecf849c_1280.jpg",
          imageAlt: "Hero 10",
        },
      ]}
      buttons={[
        {
          text: "تسوّق الآن",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "https://pixabay.com/get/gf0c8707736195d32fe0ef01474770e0f66c1cc680cd6c799284b184b7cdcf202ab35ab2493fe35934d655f1ab48de60a9e1ef5eb84f55a2e8e2ca5fff4067701_1280.jpg",
          alt: "Customer 1",
        },
        {
          src: "https://pixabay.com/get/g5fa188ca0aeff4946995fe1fb8d13156b781cd5ab46cba92d7e427c97fe8f0092b3feceaf573d53d2a82352528c18d79af94a09f3e94e7814f1f0474cb6f48f8_1280.jpg",
          alt: "Customer 2",
        },
        {
          src: "https://pixabay.com/get/g3a103ec6a251b95f55bfb00f6920c49d80923203fddc0de16b75d7fc12233293543f17559492fa029e367752d7c6ad77eea370abb9eab9ae7d734a15a6f6372e_1280.jpg",
          alt: "Customer 3",
        },
        {
          src: "https://pixabay.com/get/g7d230a7bea3241dd903089da5a770ce9d69a96ff12fe44f4138e0676b4dee8f5fd7f38ba8a09577a013c71796f2c8ec0c0564a54bf908f2d91baa6d424ac4e75_1280.jpg",
          alt: "Customer 4",
        },
        {
          src: "https://pixabay.com/get/gec59766ce238fb4c63cc18edaaa77c8142c24c786133c3edb4b7305082bff91812ff4ce2125a165f1eaa9c496e4d738a637d4513c2fb9eadf3f6b7506c59a964_1280.jpg",
          alt: "Customer 5",
        },
      ]}
      marqueeItems={[
        {
          type: "image",
          src: "https://pixabay.com/get/g5457a7f417050a0d828b73aab94a592fb366e9fab3f241db3d18f3840778889d358dbbd8432840d6868c81aebc1810021c578424806b975f7dd1edff663870c8_1280.jpg",
          alt: "Brand 1",
        },
        {
          type: "image",
          src: "https://pixabay.com/get/gf9d9a6747cf04d579d1b800701430252565d94624a3edfa8e5ef52ffb350132be28daa4613e620f478d14ce6c5b6278117b74d19875ac16216b7c68dd8bb825f_1280.jpg",
          alt: "Brand 2",
        },
        {
          type: "image",
          src: "https://pixabay.com/get/g115546ab542ebfc2acbcbc23b0f87b3a613a6371b11892180df82635fed679ad8862e29de20ee461241a519f0e0877306f011b5d18d676d5a8547c8b294c116f_1280.jpg",
          alt: "Brand 3",
        },
        {
          type: "image",
          src: "https://pixabay.com/get/g461e273c4fb5bd0e36952e1a51eb3f0886599a945a5cf8fd951b212b9828be95ee8d0221a4bb40bba002276692670396aa5df0467f23f8c2f86e4e6f1b0e9171_1280.jpg",
          alt: "Brand 4",
        },
        {
          type: "image",
          src: "https://pixabay.com/get/gb61d7d17c2677171a7b525d4bd7564da256034c5fc975a9c96a17c94c7af08dea6d990a7bcd7d1981d61b316d1a93e6ae3242bc9543c5d24168e2af341cc42d6_1280.jpg",
          alt: "Brand 5",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="قصة العزب"
      description="منذ سنوات، ونحن نكرس جهودنا لاختيار أفضل الأحذية التي تجمع بين الراحة والجمال لكل الأجيال."
      imageSrc="https://pixabay.com/get/gaf7a7a135e6b7b2e2b57350ae0ee24c2820358bd1deb4acb2ef1371c14b52192ab9dac7406e955699453d27b583303abc8a01321918805265347c027aa7c0280_1280.jpg?_wi=1"
      imageAlt="About Store"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "m1",
          title: "أحذية الرجال",
          description: "أناقة يومية ورسمية",
          tag: "جديد",
          imageSrc: "https://pixabay.com/get/g768a99997e62634a628f0d4d9e6e769864610fe3595206d16915c23a8e2c6456f9763c606ba7742f85aea49da199b48b6607cbd83293b5489b57ff06bed4f946_1280.jpg?_wi=1",
        },
        {
          id: "m2",
          title: "أحذية النساء",
          description: "تصاميم عصرية لكل مناسبة",
          tag: "جديد",
          imageSrc: "https://pixabay.com/get/g3b4ee2c47cb553d49c6b985c774f677c5c0f4d9cf500c117feb1aaf49f43ac34ea97d391679bcfc3577e1e02010323443ad86fa2e560e31485b4cd7cb647e68d_1280.jpg?_wi=1",
        },
        {
          id: "m3",
          title: "أحذية الأطفال",
          description: "راحة ومتانة للصغار",
          tag: "جديد",
          imageSrc: "https://pixabay.com/get/g04ec022eddc9c41cc02efb0dd3ae9ceec4dbd8d5a9dfe026527cd886056655a7b3aa88bc445dc2d1e0c583f3935b59370cbbdb08da35debc6d52bacfcd7f8048_1280.jpg",
        },
      ]}
      title="أقسامنا المميزة"
      description="تشكيلة واسعة تلبي كافة الأذواق"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "حذاء رجالي كلاسيك",
          price: "299 SAR",
          variant: "جلد طبيعي",
          imageSrc: "https://pixabay.com/get/g7d0a425129e477967e15287a80443745bf124c27cf65dddde07f99f5069c5dd1699bde4cdb6b0ea0c8af393fc32eb2c413a339a913fa7f208d5237b65a9a1311_1280.jpg",
        },
        {
          id: "p2",
          name: "كعب عالي عصري",
          price: "350 SAR",
          variant: "سهرة",
          imageSrc: "https://pixabay.com/get/g7e6ad1dce93bb4b4414092345dff1567be04ac50be4210f1480b58b11b72657540e9c63270f24aa51d9f66c4fd668bb47bdfac08dc456b44caf43adcb7007df7_1280.jpg",
        },
        {
          id: "p3",
          name: "حذاء رياضي أطفال",
          price: "150 SAR",
          variant: "يومي",
          imageSrc: "https://pixabay.com/get/g690308b4df1c4506ad1debcb2901d2c9132991056ba4fe1d68b91c2437875942790997d4c95e2afde8f2bd25d162e9c62fecd1397c1801f562c97a593cf3dd1c_1280.jpg",
        },
        {
          id: "p4",
          name: "حذاء أطفال",
          price: "120 SAR",
          variant: "رضع",
          imageSrc: "https://pixabay.com/get/gc8f865a5dc4eb07b85bd8e4d6018650268fae9be73f6cc9d340b634e6409d26cc3a5b4b4c8e44093b365f94899e9c241dd528adf27537e535e3545c720ab6151_1280.jpg",
        },
        {
          id: "p5",
          name: "حذاء جري",
          price: "400 SAR",
          variant: "رياضي",
          imageSrc: "https://pixabay.com/get/g8dc438e8cdcf7134549cd76c21463a674ef65316868f7d36503c5f4cd680cec68c605e503cd986aeb594db8825a2a2541256c1a4c2b25d198882d9ae6680cfa6_1280.jpg",
        },
        {
          id: "p6",
          name: "حذاء رسمي بنات",
          price: "180 SAR",
          variant: "مدرسة",
          imageSrc: "https://pixabay.com/get/g6cd0d796da39409a29f3dbe7d32685a7326007fed6470389b93f3368fa6aa834fb00f0389437601be279dcafe35c2ee0715cfc7f180f2dce342e52e9cf6e2a2a_1280.jpg",
        },
      ]}
      title="الأكثر مبيعاً"
      description="تصفح مختاراتنا الأكثر طلباً"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "1000+",
          title: "منتج متنوع",
          description: "أحذية لكل العائلة",
          icon: ShoppingBag,
        },
        {
          id: "2",
          value: "5000+",
          title: "عميل سعيد",
          description: "تجربة شراء مميزة",
          icon: Users,
        },
        {
          id: "3",
          value: "10+",
          title: "سنوات خبرة",
          description: "الجودة عنواننا",
          icon: Award,
        },
      ]}
      title="نجاحنا بالأرقام"
      description="ثقة عملائنا هي سر نمونا"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "سارة أحمد",
          date: "12/2024",
          title: "عميل دائم",
          quote: "أحذية مريحة وأنيقة جداً!",
          tag: "راضي",
          avatarSrc: "https://pixabay.com/get/g9c94a9206c24218024647d672f543db6e8e3f4eaf7b4569444ab3ef66afd58a41d678cf70746ad734a1a1aeddeb3005a2fcbdb6f9a1415d00652687ec8f4fe00_1280.jpg",
          imageSrc: "https://pixabay.com/get/g6ab8ed0667fe7c01fd7082587c111926787088933d346514b8b1f4292cce1c2b94c7e2d59bb39717567ed14c820eaa046b77879d71945b350b259a833d70381c_1280.jpg?_wi=2",
          imageAlt: "happy customer fashion store",
        },
        {
          id: "2",
          name: "خالد محمد",
          date: "11/2024",
          title: "عميل دائم",
          quote: "الجودة ممتازة والتعامل راقي.",
          tag: "راضي",
          avatarSrc: "https://pixabay.com/get/gaca81c31d44ce4e6e5326601006685630b125e1317f64c7076123a6221813ac449d6cd8aedb3b2518b7f1639eb0533d7317a3d74f318da03b7da574b4530a888_1280.jpg",
          imageSrc: "https://pixabay.com/get/gfd5bb9fd4c4e06c1cd5edcbf5ae35ba869a712be458d491d004ac2c3fddb4f8d9feb522e098e282ef88a89a6b21bd650c009ecd3a8fe07712f6130d0035b7077_1280.jpg?_wi=2",
          imageAlt: "happy customer fashion store",
        },
        {
          id: "3",
          name: "نورة علي",
          date: "10/2024",
          title: "عميل دائم",
          quote: "أجد دائماً مقاسات مناسبة لأطفالي.",
          tag: "راضي",
          avatarSrc: "https://pixabay.com/get/ge8c8d9dad9fb92f5fe8284b734f33ea5efaea692320f3fdfe4ca7255b61af189e89a74fb02935333947e7af71d3f1c27_1280.jpg",
          imageSrc: "https://pixabay.com/get/gaf7a7a135e6b7b2e2b57350ae0ee24c2820358bd1deb4acb2ef1371c14b52192ab9dac7406e955699453d27b583303abc8a01321918805265347c027aa7c0280_1280.jpg?_wi=2",
          imageAlt: "happy customer fashion store",
        },
        {
          id: "4",
          name: "فيصل عبدالله",
          date: "09/2024",
          title: "عميل دائم",
          quote: "سرعة في التوصيل وتغليف رائع.",
          tag: "راضي",
          avatarSrc: "https://pixabay.com/get/g9a317c85b83a86b2c7ec185888793716d6560bff76813fcadd046651a135a4dc5a323b26c612bd07ae000ca3456ad49cc5342bb3408ea0e76ff89c868e539c41_1280.jpg",
          imageSrc: "https://pixabay.com/get/g768a99997e62634a628f0d4d9e6e769864610fe3595206d16915c23a8e2c6456f9763c606ba7742f85aea49da199b48b6607cbd83293b5489b57ff06bed4f946_1280.jpg?_wi=2",
          imageAlt: "happy customer fashion store",
        },
        {
          id: "5",
          name: "منى فهد",
          date: "08/2024",
          title: "عميل دائم",
          quote: "أنصح الجميع بزيارة المتجر.",
          tag: "راضي",
          avatarSrc: "https://pixabay.com/get/gfd1be17b1d3a108b5576700b3b9e2d4afb32ff00c99fb9be7ef069cdf07cf44e9937896c1c18f8f6c6711458149c7ea0bf040c7de747092ad0556132b1def9bc_1280.jpg",
          imageSrc: "https://pixabay.com/get/g3b4ee2c47cb553d49c6b985c774f677c5c0f4d9cf500c117feb1aaf49f43ac34ea97d391679bcfc3577e1e02010323443ad86fa2e560e31485b4cd7cb647e68d_1280.jpg?_wi=2",
          imageAlt: "happy customer fashion store",
        },
      ]}
      title="آراء عملائنا"
      description="يسعدنا دائماً سماع تجاربكم معنا"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "هل يوجد استبدال للمقاسات؟",
          content: "نعم، يمكنك استبدال المقاس خلال 14 يوماً.",
        },
        {
          id: "f2",
          title: "هل التوصيل مجاني؟",
          content: "التوصيل مجاني للطلبات فوق 300 ريال.",
        },
        {
          id: "f3",
          title: "كيف أختار المقاس المناسب؟",
          content: "تفضل بالاطلاع على دليل المقاسات المرفق مع كل منتج.",
        },
      ]}
      title="الأسئلة الشائعة"
      description="هل لديك استفسار آخر؟ نحن هنا للمساعدة"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="تواصل معنا"
      title="هل تحتاج إلى مساعدة؟"
      description="فريق خدمة العملاء متاح للرد على استفساراتكم."
      buttons={[
        {
          text: "راسلنا عبر واتساب",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://pixabay.com/get/g122f0eda9bdfbd66b3b088690e80f2e7b2995ec5b5082cc0fa8e46cea485870168382979c73745ec1e38545f04b38f1a30e8889455ef83b76096bb3869e53150_1280.jpg"
      logoText="العزب"
      columns={[
        {
          title: "روابط سريعة",
          items: [
            {
              label: "الرئيسية",
              href: "#hero",
            },
            {
              label: "تسوق الآن",
              href: "#products",
            },
          ],
        },
        {
          title: "خدمة العملاء",
          items: [
            {
              label: "سياسة الاستبدال",
              href: "#",
            },
            {
              label: "تواصل معنا",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
