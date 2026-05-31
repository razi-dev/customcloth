"use client"

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Sidebar, SidebarMenuButton, SidebarProvider, SidebarTrigger, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenuItem, SidebarMenu, SidebarFooter, SidebarSeparator } from '@/components/ui/sidebar';
import { ChevronDown, ChevronRight, Star, ShoppingCart, Heart, Search, Move3d, MessageSquare, Share, Camera, Sparkles, StarHalf, User, X, FileImage, LayoutGrid, Upload, Palette, Copy, Bot, SquareArrowOutUpRight, Eye } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import * as z from 'zod';

// Placeholder images from placeholder-images.json
import { PlaceHolderImages } from '@/lib/placeholder-images';

// AI Imports
import { generateApparelConcept } from '@/ai/flows/generate-apparel-concept'; // Import the AI function

// Dummy 3D Model Data (Placeholder)
const apparelModels = [
  { id: 'tshirt', name: 'Classic T-Shirt', src: '/models/tshirt.glb' }, // Dummy paths
  { id: 'jersey', name: 'Pro Jersey', src: '/models/jersey.glb' },
  { id: 'hoodie', name: 'Urban Hoodie', src: '/models/hoodie.glb' },
];

// AI Modal Form Schema
const aiDesignSchema = z.object({
  prompt: z.string().min(1, "Please enter a description for your concept."),
});

// Ensure placeholder images are loaded
const heroBackground = PlaceHolderImages.find(img => img.id === 'hero-background') || { imageUrl: 'https://picsum.photos/seed/hero/1920/1080', imageHint: 'futuristic abstract background' };
const featuredProduct1 = PlaceHolderImages.find(img => img.id === 'featured-product-1') || { imageUrl: 'https://picsum.photos/seed/featured1/600/400', imageHint: 't-shirt mockup' };
const featuredProduct2 = PlaceHolderImages.find(img => img.id === 'featured-product-2') || { imageUrl: 'https://picsum.photos/seed/featured2/600/400', imageHint: 'jersey mockup' };
const featuredProduct3 = PlaceHolderImages.find(img => img.id === 'featured-product-3') || { imageUrl: 'https://picsum.photos/seed/featured3/600/400', imageHint: 'hoodie mockup' };
const trendingDesign1 = PlaceHolderImages.find(img => img.id === 'trending-design-1') || { imageUrl: 'https://picsum.photos/seed/trending1/400/400', imageHint: 'dragon t-shirt design' };
const trendingDesign2 = PlaceHolderImages.find(img => img.id === 'trending-design-2') || { imageUrl: 'https://picsum.photos/seed/trending2/400/400', imageHint: 'geometric jersey design' };
const trendingDesign3 = PlaceHolderImages.find(img => img.id === 'trending-design-3') || { imageUrl: 'https://picsum.photos/seed/trending3/400/400', imageHint: 'abstract hoodie design' };
const trendingDesign4 = PlaceHolderImages.find(img => img.id === 'trending-design-4') || { imageUrl: 'https://picsum.photos/seed/trending4/400/400', imageHint: 'sports team jersey design' };
const trendingDesign5 = PlaceHolderImages.find(img => img.id === 'trending-design-5') || { imageUrl: 'https://picsum.photos/seed/trending5/400/400', imageHint: 'vintage sportswear design' };
const trendingDesign6 = PlaceHolderImages.find(img => img.id === 'trending-design-6') || { imageUrl: 'https://picsum.photos/seed/trending6/400/400', imageHint: 'minimalist t-shirt design' };
const featureIcon1 = PlaceHolderImages.find(img => img.id === 'feature-icon-3d') || { imageUrl: 'https://picsum.photos/seed/feature1/50/50', imageHint: '3d design icon' };
const featureIcon2 = PlaceHolderImages.find(img => img.id === 'feature-icon-2d') || { imageUrl: 'https://picsum.photos/seed/feature2/50/50', imageHint: '2d editor icon' };
const featureIcon3 = PlaceHolderImages.find(img => img.id === 'feature-icon-team') || { imageUrl: 'https://picsum.photos/seed/feature3/50/50', imageHint: 'team order icon' };
const featureIcon4 = PlaceHolderImages.find(img => img.id === 'feature-icon-ai') || { imageUrl: 'https://picsum.photos/seed/feature4/50/50', imageHint: 'ai assistant icon' };
const featureIcon5 = PlaceHolderImages.find(img => img.id === 'feature-icon-template') || { imageUrl: 'https://picsum.photos/seed/feature5/50/50', imageHint: 'template library icon' };
const featureIcon6 = PlaceHolderImages.find(img => img.id === 'feature-icon-delivery') || { imageUrl: 'https://picsum.photos/seed/feature6/50/50', imageHint: 'fast delivery icon' };
const featureIcon7 = PlaceHolderImages.find(img => img.id === 'feature-icon-materials') || { imageUrl: 'https://picsum.photos/seed/feature7/50/50', imageHint: 'quality materials icon' };
const featureIcon8 = PlaceHolderImages.find(img => img.id === 'feature-icon-preview') || { imageUrl: 'https://picsum.photos/seed/feature8/50/50', imageHint: 'live preview icon' };
const designOfTheDayMockup = PlaceHolderImages.find(img => img.id === 'design-of-day-mockup') || { imageUrl: 'https://picsum.photos/seed/design-day/800/600', imageHint: 'featured design mockup' };
const bestSeller1 = PlaceHolderImages.find(img => img.id === 'best-seller-1') || { imageUrl: 'https://picsum.photos/seed/best1/300/300', imageHint: 'best selling t-shirt' };
const bestSeller2 = PlaceHolderImages.find(img => img.id === 'best-seller-2') || { imageUrl: 'https://picsum.photos/seed/best2/300/300', imageHint: 'best selling jersey' };
const bestSeller3 = PlaceHolderImages.find(img => img.id === 'best-seller-3') || { imageUrl: 'https://picsum.photos/seed/best3/300/300', imageHint: 'best selling hoodie' };
const communityDesign1 = PlaceHolderImages.find(img => img.id === 'community-design-1') || { imageUrl: 'https://picsum.photos/seed/community1/400/400', imageHint: 'community design example 1' };
const communityDesign2 = PlaceHolderImages.find(img => img.id === 'community-design-2') || { imageUrl: 'https://picsum.photos/seed/community2/400/400', imageHint: 'community design example 2' };
const communityDesign3 = PlaceHolderImages.find(img => img.id === 'community-design-3') || { imageUrl: 'https://picsum.photos/seed/community3/400/400', imageHint: 'community design example 3' };
const categoryTshirt = PlaceHolderImages.find(img => img.id === 'category-tshirt') || { imageUrl: 'https://picsum.photos/seed/cat1/300/300', imageHint: 't-shirt category' };
const categoryJersey = PlaceHolderImages.find(img => img.id === 'category-jersey') || { imageUrl: 'https://picsum.photos/seed/cat2/300/300', imageHint: 'jersey category' };
const categoryHoodie = PlaceHolderImages.find(img => img.id === 'category-hoodie') || { imageUrl: 'https://picsum.photos/seed/cat3/300/300', imageHint: 'hoodie category' };
const categoryCap = PlaceHolderImages.find(img => img.id === 'category-cap') || { imageUrl: 'https://picsum.photos/seed/cat4/300/300', imageHint: 'cap category' };
const categoryShorts = PlaceHolderImages.find(img => img.id === 'category-shorts') || { imageUrl: 'https://picsum.photos/seed/cat5/300/300', imageHint: 'shorts category' };
const categorySportswear = PlaceHolderImages.find(img => img.id === 'category-sportswear') || { imageUrl: 'https://picsum.photos/seed/cat6/300/300', imageHint: 'sportswear category' };
const readyToBuyProduct1 = PlaceHolderImages.find(img => img.id === 'ready-to-buy-1') || { imageUrl: 'https://picsum.photos/seed/rtb1/300/300', imageHint: 'ready to ship product 1' };
const testimonial1 = PlaceHolderImages.find(img => img.id === 'testimonial-1') || { imageUrl: 'https://picsum.photos/seed/test1/50/50', imageHint: 'customer photo 1' };
const testimonial2 = PlaceHolderImages.find(img => img.id === 'testimonial-2') || { imageUrl: 'https://picsum.photos/seed/test2/50/50', imageHint: 'customer photo 2' };
const mobileAppMockup = PlaceHolderImages.find(img => img.id === 'mobile-app-mockup') || { imageUrl: 'https://picsum.photos/seed/mobilemock/300/600', imageHint: 'phone mockup displaying app' };

// Mock data - Replace with actual data fetching
const featuredProducts = [
  { id: 'fp1', name: 'Classic Tee', price: 25, rating: 4.8, imageUrl: featuredProduct1.imageUrl, imageHint: featuredProduct1.imageHint },
  { id: 'fp2', name: 'Pro Jersey', price: 60, rating: 4.9, imageUrl: featuredProduct2.imageUrl, imageHint: featuredProduct2.imageHint },
  { id: 'fp3', name: 'Urban Hoodie', price: 75, rating: 4.7, imageUrl: featuredProduct3.imageUrl, imageHint: featuredProduct3.imageHint },
];

const trendingDesigns = [
  { id: 'td1', name: 'Dragon Fire Kit', rating: 4.9, views: 12.4, imageUrl: trendingDesign1.imageUrl, imageHint: trendingDesign1.imageHint, category: 'Jerseys', tag: '🔥 Trending #1' },
  { id: 'td2', name: 'Geometric Flow', rating: 4.7, views: 8.2, imageUrl: trendingDesign2.imageUrl, imageHint: trendingDesign2.imageHint, category: 'T-Shirts' },
  { id: 'td3', name: 'Cyberpunk Wave', rating: 4.8, views: 10.1, imageUrl: trendingDesign3.imageUrl, imageHint: trendingDesign3.imageHint, category: 'Hoodies' },
  { id: 'td4', name: 'Retro Sports', rating: 4.6, views: 9.5, imageUrl: trendingDesign4.imageUrl, imageHint: trendingDesign4.imageHint, category: 'Jerseys', tag: 'Sports' },
  { id: 'td5', name: 'Vintage Athletic', rating: 4.5, views: 7.8, imageUrl: trendingDesign5.imageUrl, imageHint: trendingDesign5.imageHint, category: 'Sportswear' },
  { id: 'td6', name: 'Minimalist Lines', rating: 4.9, views: 15.0, imageUrl: trendingDesign6.imageUrl, imageHint: trendingDesign6.imageHint, category: 'T-Shirts' },
];

const features = [
  { title: '3D Designer', description: 'Real-time apparel visualization', icon: Move3d, hint: '3d design icon' },
  { title: '2D Editor', description: 'Fast editing experience', icon: Camera, hint: '2d editor icon' },
  { title: 'Team Orders', description: 'Bulk customization', icon: Copy, hint: 'team order icon' },
  { title: 'AI Design Assistant', description: 'Generate apparel concepts', icon: Bot, hint: 'ai assistant icon' },
  { title: 'Template Library', description: '1000+ ready-made designs', icon: LayoutGrid, hint: 'template library icon' },
  { title: 'Fast Delivery', description: 'Quick production & shipping', icon: SquareArrowOutUpRight, hint: 'fast delivery icon' },
  { title: 'Quality Materials', description: 'Premium fabrics', icon: FileImage, hint: 'quality materials icon' },
  { title: 'Live Preview', description: 'See before ordering', icon: Upload, hint: 'live preview icon' },
];

const categories = [
  { name: 'T-Shirts', icon: '👕', image: categoryTshirt.imageUrl, imageHint: categoryTshirt.imageHint },
  { name: 'Jerseys', icon: '🏀', image: categoryJersey.imageUrl, imageHint: categoryJersey.imageHint },
  { name: 'Hoodies', icon: '🧥', image: categoryHoodie.imageUrl, imageHint: categoryHoodie.imageHint },
  { name: 'Caps', icon: '🧢', image: categoryCap.imageUrl, imageHint: categoryCap.imageHint },
  { name: 'Shorts', icon: '🩳', image: categoryShorts.imageUrl, imageHint: categoryShorts.imageHint },
  { name: 'Sportswear', icon: '🎽', image: categorySportswear.imageUrl, imageHint: categorySportswear.imageHint },
];

const testimonials = [
  { text: 'Amazing quality and delivery speed. Highly recommend!', name: 'Alex Johnson', rating: 5, photo: testimonial1.imageUrl, photoHint: testimonial1.photoHint },
  { text: 'The 3D designer is incredible! Made my vision come to life.', name: 'Sarah Lee', rating: 5, photo: testimonial2.imageUrl, photoHint: testimonial2.photoHint },
  { text: 'Best custom apparel I\'ve ever bought. Super impressed!', name: 'Mike Chen', rating: 4.5, photo: testimonial1.imageUrl, photoHint: testimonial1.photoHint },
];

const stats = [
  { value: 50000, label: 'Designs Created' },
  { value: 15000, label: 'Orders Delivered' },
  { value: 4.9, label: 'Customer Rating' },
  { value: '99%', label: 'Customer Satisfaction' },
];

const readyToBuyProducts = [
  { id: 'rtb1', name: 'Performance Tee', price: 30, imageUrl: readyToBuyProduct1.imageUrl, imageHint: readyToBuyProduct1.imageHint, colors: ['#000000', '#FFFFFF', '#FF0000'], sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'rtb2', name: 'Training Shorts', price: 40, imageUrl: readyToBuyProduct1.imageUrl, imageHint: readyToBuyProduct1.imageHint, colors: ['#0000FF', '#00FF00', '#FFFF00'], sizes: ['M', 'L', 'XL'] },
  { id: 'rtb3', name: 'Athletic Socks', price: 15, imageUrl: readyToBuyProduct1.imageUrl, imageHint: readyToBuyProduct1.imageHint, colors: ['#CCCCCC', '#000000'], sizes: ['One Size'] },
];

const navItems = [
  { name: 'Home', href: '#hero' },
  { name: 'Designs', href: '#trending-designs' },
  { name: 'Community', href: '#community-showcase' },
  { name: 'Categories', href: '#categories' },
  { name: 'Features', href: '#features' },
  { name: 'Testimonials', href: '#testimonials' }, // Changed from Contact to Testimonials to match section ID
];

const footerColumns = [
  {
    title: 'Company',
    links: ['About', 'Careers', 'Blog'],
  },
  {
    title: 'Support',
    links: ['FAQ', 'Contact', 'Shipping', 'Returns'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Cookies'],
  },
  {
    title: 'Social',
    links: ['Instagram', 'Facebook', 'X', 'YouTube'],
  },
];

const initialAccentColors = ['#007AFF', '#76FF03', '#E5007A', '#8A2BE2']; // Electric Blue, Lime Green, Crimson Red, Royal Purple

// Dummy function to simulate model loading
const ModelViewer = ({ modelSrc, ...props }: { modelSrc: string, className?: string }) => (
  <div {...props} className={`${props.className || ''} flex items-center justify-center text-white/70 bg-black/50 animate-pulse rounded-lg`}>
    <p>3D Model Placeholder: {modelSrc.split('/').pop()}</p>
  </div>
);

const Homepage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Not directly used, handled by Sidebar component
  const [activeNavItem, setActiveNavItem] = useState('Home');
  const [currentAccentColor, setCurrentAccentColor] = useState(initialAccentColors[0]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [rotationY, setRotationY] = useState(0);
  const [rotationX, setRotationX] = useState(0);
  const [currentModelIndex, setCurrentModelIndex] = useState(0);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiConcept, setAiConcept] = useState<string | null>(null);

  // AI Design Assistant Modal State
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  // AI Design Assistant Form
  const aiDesignForm = useForm<z.infer<typeof aiDesignSchema>>({
    resolver: zodResolver(aiDesignSchema),
    defaultValues: {
      prompt: "",
    },
  });

  const handleGenerateConcept = async (values: z.infer<typeof aiDesignSchema>) => {
    setIsLoadingAi(true);
    setAiConcept(null); // Clear previous concept
    try {
      const result = await generateApparelConcept({ prompt: values.prompt });
      setAiConcept(result.concept);
    } catch (error) {
      console.error("Error generating concept:", error);
      // TODO: Show a toast for error
      setAiConcept("Failed to generate concept. Please try again.");
    } finally {
      setIsLoadingAi(false);
    }
  };

  // Theme and Color Customization
  useEffect(() => {
    const root = document.documentElement;
    const handleColorChange = (color: string) => {
      const hsl = hexToHsl(color);
      root.style.setProperty('--primary', `${hsl.h} ${hsl.s}% ${hsl.l}%`);
      // Adjust foreground based on lightness for better contrast
      root.style.setProperty('--primary-foreground', `${hsl.h} ${hsl.s}% ${hsl.l < 50 ? 98 : 3.9}%`);
      // Using primary color for accent as well for simplicity, could be different
      root.style.setProperty('--accent', `${hsl.h} ${hsl.s}% ${hsl.l}%`);
      root.style.setProperty('--accent-foreground', `${hsl.h} ${hsl.s}% ${hsl.l < 50 ? 98 : 3.9}%`);
      setCurrentAccentColor(color);
    };

    // Initialize with the first color
    handleColorChange(initialAccentColors[0]);

    const handleThemeToggle = (darkMode: boolean) => {
      root.classList.toggle('dark', darkMode);
      setIsDarkMode(darkMode);
    };

    // Initialize dark mode
    handleThemeToggle(true);

    // Cycle through accent colors every 10 seconds
    const colorCycleInterval = setInterval(() => {
      const currentIndex = initialAccentColors.indexOf(currentAccentColor);
      const nextIndex = (currentIndex + 1) % initialAccentColors.length;
      handleColorChange(initialAccentColors[nextIndex]);
    }, 10000);

    return () => clearInterval(colorCycleInterval);
  }, [currentAccentColor]);

  // Smooth Scrolling & Scroll Animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    lenisRef.current = new Lenis({
      lerp: 0.1,
      smooth: true,
      smoothTouch: false,
      infinite: false,
    });

    const animationFrame = (time: number) => {
      lenisRef.current?.raf(time);
      requestAnimationFrame(animationFrame);
    };
    requestAnimationFrame(animationFrame);

    // Update active nav item based on scroll position
    const updateActiveNavItem = () => {
      let currentSection = 'Home';
      const scrollPosition = lenisRef.current?.scroll() ?? 0;
      const viewportHeight = window.innerHeight;

      sectionRefs.current.forEach((ref, index) => {
        if (ref) {
          const elementTop = ref.offsetTop;
          const elementBottom = elementTop + ref.offsetHeight;
          // Consider element active if its center is close to the viewport center
          const isActive = scrollPosition + viewportHeight * 0.5 > elementTop && scrollPosition + viewportHeight * 0.5 < elementBottom;
          if (isActive) {
            currentSection = navItems[index]?.name || 'Home';
          }
        }
      });
      setActiveNavItem(currentSection);
    };

    lenisRef.current?.on('scroll', updateActiveNavItem);

    // GSAP ScrollTrigger Animations
    gsap.utils.toArray('.animate-on-scroll').forEach((element: any) => {
      gsap.from(element, {
        y: 50,
        opacity: 0,
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Hero 3D model interaction simulation
    const heroElement = heroRef.current;
    if (heroElement) {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = heroElement.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const newRotationY = ((x - centerX) / centerX) * 15; // Max 15 degrees rotation
        const newRotationX = ((y - centerY) / centerY) * -10; // Max 10 degrees rotation

        setRotationY(newRotationY);
        setRotationX(newRotationX);
      };

      const handleWheel = (e: WheelEvent) => {
        e.preventDefault();
        setZoomLevel(prev => Math.max(0.5, Math.min(2, prev + e.deltaY * -0.001)));
      };

      // Cycle through models every 5 seconds
      const modelCycleInterval = setInterval(() => {
        setCurrentModelIndex((prevIndex) => (prevIndex + 1) % apparelModels.length);
      }, 5000);

      heroElement.addEventListener('mousemove', handleMouseMove);
      heroElement.addEventListener('wheel', handleWheel);

      return () => {
        heroElement.removeEventListener('mousemove', handleMouseMove);
        heroElement.removeEventListener('wheel', handleWheel);
        clearInterval(modelCycleInterval);
        lenisRef.current?.destroy();
      };
    }

    return () => {
      lenisRef.current?.destroy();
    };
  }, []);

  // Assign refs to sections based on navItems
  useEffect(() => {
    sectionRefs.current = navItems.map(item => document.getElementById(item.href.substring(1)) as HTMLDivElement | null);
  }, []);


  // Helper function for smooth scrolling to section
  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.substring(1));
    if (element && lenisRef.current) {
      const navHeight = 80; // Approximate height of the sticky nav bar
      lenisRef.current.scrollTo(element, { offset: -navHeight });
    }
  };

  // Function to handle theme toggle
  const toggleTheme = () => {
    const root = document.documentElement;
    const newMode = !isDarkMode;
    root.classList.toggle('dark', newMode);
    setIsDarkMode(newMode);
  };

  // Hex to HSL conversion
  function hexToHsl(hex: string): { h: number; s: number; l: number } {
    let r = 0, g = 0, b = 0;
    if (hex.startsWith('#')) {
      hex = hex.slice(1);
    }
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    r = parseInt(hex.substring(0, 2), 16) / 255;
    g = parseInt(hex.substring(2, 4), 16) / 255;
    b = parseInt(hex.substring(4, 6), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      h = l > 0.5 ? (d / (2 - max - min)) : (d / (max + min));
    }

    const s = l > 0.5 ? (max - min) / (2 - max - min) : (max - min) / (max + min);

    return { h: h * 360, s: s * 100, l: l * 100 };
  }

  // Filter trending designs based on active tab
  const filteredTrendingDesigns = activeTab === 'All'
    ? trendingDesigns
    : trendingDesigns.filter(design => design.category === activeTab || (activeTab === 'Sports' && ['Jerseys', 'Sportswear'].includes(design.category)));

  return (
    <SidebarProvider>
      <div className={cn("relative min-h-screen bg-background text-foreground", isDarkMode ? 'dark' : 'light')}>
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 flex items-center justify-between h-20 px-6 py-4 backdrop-blur-lg bg-background/70 border-b border-border/50">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="md:hidden" />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => scrollToSection('#hero')}
              data-ai-hint="logo netwear studio"
            >
              <Image src="/logo.svg" alt="NetWear Studio Logo" width={30} height={30} priority />
              <span className="text-xl font-bold font-headline">NetWear Studio</span>
            </motion.div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className={cn(
                  'relative font-medium text-sm hover:text-primary transition-colors after:absolute after:-bottom-[2px] after:left-0 after:h-[2px] after:w-full after:origin-center after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100',
                  activeNavItem === item.name ? 'text-primary after:scale-x-100' : 'text-muted-foreground'
                )}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
              >
                {item.name}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => { /* TODO: Implement search */ }}>
                    <Search className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Search</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => { /* TODO: Implement cart */ }}>
                    <ShoppingCart className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Cart</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => { /* TODO: Implement profile */ }}>
                    <User className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Profile</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={toggleTheme}>
                    {isDarkMode ? <Sparkles className="h-5 w-5" /> : <><span className="sr-only">Switch to Dark Mode</span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 3v2m0 14v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2m0 7v2m-7-7H3m18 0h-2M3.7 2.7a.98.98 0 0 1 1.4-.1l1.4-1.4a.98.98 0 0 1 1.4 0l.7.7a.98.98 0 0 1 0 1.4l-1.4 1.4a.98.98 0 0 1-1.4 0l-.7-.7a.98.98 0 0 1-.7-1.4zM20.3 20.3a.98.98 0 0 1 1.4-.1l1.4-1.4a.98.98 0 0 1 0 1.4l-1.4 1.4a.98.98 0 0 1-1.4 0l-.7-.7a.98.98 0 0 1-.7-1.4zM20.3 3.7a.98.98 0 0 1 .1 1.4l-1.4 1.4a.98.98 0 0 1-1.4 0l-.7-.7a.98.98 0 0 1-.7-1.4zM3.7 20.3a.98.98 0 0 1 .1 1.4l-1.4 1.4a.98.98 0 0 1-1.4 0l-.7-.7a.98.98 0 0 1-.7-1.4zM12 5a7 7 0 0 1 7 7m-7-7a7 7 0 0 0-7 7"/></svg></>)}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </nav>

        {/* Hero Section */}
        <section
          id="hero"
          ref={heroRef}
          className="relative h-screen w-full flex items-center justify-center overflow-hidden"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(var(--primary), 0.1) 0%, rgba(0, 0, 0, ${isDarkMode ? '0.8' : '0.2'}) 70%)`,
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)' // Soft gradient glow
          }}
        >
          {/* Interactive 3D Apparel Showcase (Simulation) */}
          <div
            className="absolute inset-0 z-0 flex items-center justify-center"
            style={{
              transform: `perspective(1000px) rotateY(${rotationY}deg) rotateX(${rotationX}deg) scale(${zoomLevel})`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            <div className="w-[60%] h-[80%] relative animate-pulse">
              {/* Dynamically load model source */}
              <ModelViewer
                modelSrc={apparelModels[currentModelIndex].src}
                className="absolute inset-0 rounded-lg shadow-xl border border-muted/30"
              />
              <Image
                src={heroBackground.imageUrl}
                alt={heroBackground.imageHint}
                layout="fill"
                objectFit="contain"
                className="absolute inset-0 opacity-30 drop-shadow-glow animate-float"
                data-ai-hint={heroBackground.imageHint}
              />
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center text-sm text-muted-foreground opacity-70">
                <p>Scroll to zoom, drag to rotate</p>
              </div>
            </div>
          </div>

          {/* Hero Layout */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto px-6">
            {/* Left Side: Platform Headline */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -50 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center md:text-left md:w-1/3 mb-12 md:mb-0"
            >
              <h1 className="text-5xl sm:text-6xl font-bold font-headline leading-tight text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">
                DESIGN.
                <br />
                WEAR.
                <br />
                STAND OUT.
              </h1>
              <p className="text-lg text-muted-foreground font-body mt-4">
                Create premium custom apparel with our real-time 3D designer.
              </p>
              <p className="text-base text-muted-foreground/80 max-w-md mx-auto md:mx-0 mt-2">
                Design jerseys, T-shirts, hoodies and sportswear exactly how you imagine them.
              </p>
              <div className="flex justify-center md:justify-start gap-4 mt-6">
                <Button size="lg" className="text-base font-semibold" onClick={() => alert('Start Designing!')}>
                  Start Designing
                </Button>
                {/* AI Design Assistant Trigger */}
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button size="lg" variant="outline" className="text-base font-semibold" onClick={() => setIsAiModalOpen(true)}>
                        <Sparkles className="h-5 w-5 mr-2" /> Get AI Concept
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Need design inspiration? Let our AI help!</TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <Button size="lg" variant="outline" className="text-base font-semibold" onClick={() => scrollToSection('#trending-designs')}>
                  Explore Designs
                </Button>
              </div>
            </motion.div>

            {/* Center Area: Placeholder for 3D Model - Handled by background simulation */}
            <div className="md:w-1/3"></div>

            {/* Right Side: Live Platform Stats */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 50 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col items-center md:items-end gap-8 p-6 border border-muted/30 rounded-lg backdrop-blur-sm bg-background/30"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-right">
                  <motion.h3
                    className="text-5xl font-bold font-headline text-primary"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                  >
                    {stat.value}
                  </motion.h3>
                  <p className="text-lg font-medium text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Section 2: How It Works */}
        <section id="how-it-works" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold font-headline mb-4"
            >
              How It Works
            </motion.h2>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Transform your ideas into reality in just a few simple steps.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: '① Choose Product', description: 'Select T-shirt, Jersey, Hoodie or Cap', icon: featureIcon1.imageUrl, iconHint: featureIcon1.imageHint },
              { title: '② Customize', description: 'Use 3D Designer, Upload Logos, Add Text, Change Colors', icon: featureIcon8.imageUrl, iconHint: featureIcon8.imageHint },
              { title: '③ Order', description: 'Preview in Real Time, Place Order, Get Delivered', icon: featureIcon6.imageUrl, iconHint: featureIcon6.imageHint },
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 50, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center p-6 rounded-lg border border-muted/20 bg-secondary/10 hover:bg-secondary/20 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl animate-on-scroll"
              >
                <div className="mb-4 flex justify-center items-center w-16 h-16 mx-auto rounded-full bg-primary/10 text-primary">
                  <Image src={step.icon} alt={`${step.title} Icon`} width={30} height={30} data-ai-hint={step.iconHint}/>
                </div>
                <h3 className="text-2xl font-bold font-headline mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                {index < 2 && (
                  <motion.div
                    className="my-6 flex justify-center"
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ChevronDown className="h-8 w-8 text-primary/50" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 3: Trending Designs */}
        <section id="trending-designs" className="py-24 px-6 bg-secondary/5">
          <div className="text-center mb-12">
            <motion.h2
               variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold font-headline mb-4"
            >
              Trending Designs
            </motion.h2>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Discover the latest and greatest designs our community has to offer.
            </motion.p>
          </div>
          <div className="flex justify-center space-x-4 mb-8">
            {['All', 'T-Shirts', 'Jerseys', 'Hoodies', 'Sports'].map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? 'default' : 'outline'}
                className={cn(
                  "text-base font-medium transition-all duration-300 ease-in-out",
                  activeTab === tab
                    ? 'bg-primary text-primary-foreground border-primary hover:bg-primary/90'
                    : 'border-muted-foreground/50 text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </Button>
            ))}
          </div>
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
            }}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredTrendingDesigns.map((design) => (
              <motion.div
                key={design.id}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                className="relative group card-hover-effect overflow-hidden rounded-xl border border-muted/20 bg-background shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out animate-on-scroll"
              >
                <div className="relative w-full aspect-square">
                  <Image
                    src={design.imageUrl}
                    alt={design.name}
                    layout="fill"
                    objectFit="cover"
                    className="group-hover:scale-105 transition-transform duration-500 ease-in-out"
                    data-ai-hint={design.imageHint}
                  />
                  {design.tag && (
                    <div className="absolute top-3 left-3 bg-gradient-to-br from-primary to-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
                      {design.tag}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold font-headline">{design.name}</h3>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Star className="h-4 w-4 fill-current text-primary mr-1" />
                      {design.rating}
                      <span className="ml-3 flex items-center">
                        <Eye className="h-4 w-4 mr-1 text-muted-foreground/70" />
                        {design.views.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-muted/20">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline" className="font-medium text-xs px-4">
                          Customize
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[800px] h-[80vh] max-h-[600px] flex flex-col">
                        <DialogHeader>
                          <DialogTitle>{design.name}</DialogTitle>
                          <DialogDescription>Customize your {design.name} design.</DialogDescription>
                        </DialogHeader>
                        <div className="flex-1 flex items-center justify-center relative overflow-hidden bg-gray-900 rounded-lg">
                           {/* TODO: Integrate 3D Customizer */}
                           <div className="text-center text-white/70 animate-pulse">
                             <p>3D Customizer Placeholder</p>
                             <p>This is where the interactive 3D model will appear.</p>
                           </div>
                           <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/50 opacity-50"></div>
                          <Image
                            src={design.imageUrl}
                            alt={`${design.name} mockup`}
                            layout="fill"
                            objectFit="contain"
                            className="opacity-50"
                            data-ai-hint={design.imageHint}
                          />
                        </div>
                        <DialogFooter className="pt-4">
                          <DialogTrigger asChild>
                            <Button type="button" variant="secondary">Cancel</Button>
                          </DialogTrigger>
                          <Button type="button" onClick={() => alert('Added to cart!')}>Add to Cart</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button size="sm" className="font-medium text-xs px-4" onClick={() => alert('Added to cart!')}>
                      Buy Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Section 4: Platform Features */}
        <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
             <motion.h2
               variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold font-headline mb-4"
            >
              Unlock Your Potential
            </motion.h2>
             <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Experience the most advanced tools and services for custom apparel creation.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 border border-muted/20 rounded-lg hover:bg-accent/10 transition-all duration-300 ease-in-out shadow-sm hover:shadow-md animate-on-scroll"
              >
                <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-headline mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 5: Design of the Day */}
        <section id="design-of-the-day" className="py-24 px-6">
          <div className="max-w-7xl mx-auto bg-gradient-to-br from-sidebar-primary via-primary to-primary rounded-3xl shadow-2xl overflow-hidden p-px">
            <div className="relative bg-black rounded-3xl p-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -50 },
                  visible: { opacity: 1, x: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.8, delay: 0.2 }}
                className="lg:order-2"
              >
                <h2 className="text-5xl font-bold font-headline leading-tight mb-6">
                  Design of the Day
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Feast your eyes on this stunning creation by <span className="text-primary font-medium">@CreativeDesigner</span>.
                </p>
                <div className="flex gap-4">
                  <Button size="lg" className="text-base font-semibold" onClick={() => alert('Start Designing!')}>
                    <Copy className="h-4 w-4 mr-2" /> Customize
                  </Button>
                  <Button size="lg" variant="outline" className="text-base font-semibold">
                    <ShoppingCart className="h-4 w-4 mr-2" /> Buy Now
                  </Button>
                </div>
                <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground/80">
                  <div className="flex items-center gap-1">
                    <Heart className="h-5 w-5 text-red-500 fill-current" /> 1.2k Likes
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-5 w-5 text-primary" /> 45.8k Views
                  </div>
                  <Share className="h-5 w-5 hover:text-primary cursor-pointer" />
                </div>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 1, x: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.8, delay: 0.4 }}
                className="lg:order-1 aspect-video relative rounded-xl overflow-hidden shadow-lg border border-muted/30"
              >
                <Image
                  src={designOfTheDayMockup.imageUrl}
                  alt="Design of the Day Mockup"
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-500 ease-in-out"
                  data-ai-hint={designOfTheDayMockup.imageHint}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 6: Best Sellers */}
        <section id="best-sellers" className="py-24 px-6 bg-secondary/5">
          <div className="text-center mb-12">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold font-headline mb-4"
            >
              Best Sellers
            </motion.h2>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Explore our most popular and highly-rated custom apparel.
            </motion.p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            plugins={[]}
            setApi={(api) => {
              // You can use the API here if needed
            }}
            className="w-full max-w-7xl mx-auto"
          >
            <CarouselContent>
              {[bestSeller1, bestSeller2, bestSeller3].map((product, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                  <Card className="relative group overflow-hidden rounded-xl border border-muted/20 shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out flex flex-col animate-on-scroll">
                    <CardHeader className="p-0">
                      <div className="relative w-full aspect-square">
                        <Image
                          src={product.imageUrl}
                          alt={`Best seller ${index + 1}`}
                          layout="fill"
                          objectFit="cover"
                          className="group-hover:scale-105 transition-transform duration-500 ease-in-out"
                          data-ai-hint={product.imageHint}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-center mb-3">
                        <CardTitle className="text-lg font-bold font-headline">
                          {featuredProducts[index]?.name || `Product ${index + 1}`}
                        </CardTitle>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Star className="h-4 w-4 fill-current text-primary mr-1" />
                          {featuredProducts[index]?.rating || 4.8}
                          <span className="ml-3 flex items-center">
                            <ShoppingCart className="h-4 w-4 mr-1 text-muted-foreground/70" /> {Math.floor(Math.random() * 1000)}
                          </span>
                        </div>
                      </div>
                      <CardDescription className="text-sm text-muted-foreground mb-4">
                        {/* Placeholder description */}
                        The perfect blend of comfort and style for everyday wear.
                      </CardDescription>
                      <div className="flex justify-between items-center pt-4 border-t border-muted/20">
                        <span className="text-lg font-bold font-headline text-primary">
                          ${featuredProducts[index]?.price || 55}.00
                        </span>
                        <Button size="sm" className="font-medium text-xs px-4" onClick={() => alert('Added to cart!')}>
                          Quick Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary-foreground" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary-foreground" />
          </Carousel>
        </section>

        {/* Section 7: Community Showcase */}
        <section id="community-showcase" className="py-24 px-6 bg-background">
          <div className="text-center mb-16">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold font-headline mb-4"
            >
              Community Showcase
            </motion.h2>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Get inspired by thousands of designs created by our talented users.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[communityDesign1, communityDesign2, communityDesign3].map((img, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                className="relative group rounded-xl overflow-hidden shadow-lg border border-muted/20 hover:shadow-xl transition-shadow duration-300 ease-in-out animate-on-scroll"
              >
                <Image
                  src={img.imageUrl}
                  alt={`Community design ${index + 1}`}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                  <div className="flex items-center gap-2">
                    <Image src={testimonial1.imageUrl} alt="User Avatar" width={30} height={30} className="rounded-full" data-ai-hint={testimonial1.photoHint} />
                    <span className="font-medium">User {index + 1}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" /> 15
                    <Heart className="h-4 w-4 fill-current text-red-500" /> 120
                    <Share className="h-4 w-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 8: Categories */}
        <section id="categories" className="py-24 px-6 bg-secondary/5">
          <div className="text-center mb-16">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold font-headline mb-4"
            >
              Shop by Category
            </motion.h2>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Find exactly what you're looking for.
            </motion.p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <motion.div
                key={category.name}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 },
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative aspect-square flex flex-col items-center justify-center rounded-xl border border-muted/20 bg-background shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out cursor-pointer overflow-hidden animate-on-scroll"
                onClick={() => alert(`Viewing ${category.name}!`)}
                data-ai-hint={`category ${category.name.toLowerCase()}`}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  layout="fill"
                  objectFit="cover"
                  className="opacity-50 rounded-xl"
                  data-ai-hint={category.imageHint}
                />
                <div className="relative z-10 text-center text-white drop-shadow-lg">
                  <span className="text-4xl block mb-2">{category.icon}</span>
                  <h3 className="text-lg font-bold font-headline">{category.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 9: Ready To Buy */}
        <section id="ready-to-buy" className="py-24 px-6">
          <div className="text-center mb-16">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold font-headline mb-4"
            >
              Ready To Ship Today
            </motion.h2>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Skip the design process and grab these popular items now!
            </motion.p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {readyToBuyProducts.map((product) => (
              <Card
                key={product.id}
                className="relative group overflow-hidden rounded-xl border border-muted/20 shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out flex flex-col animate-on-scroll"
              >
                <div className="relative w-full aspect-square">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    layout="fill"
                    objectFit="cover"
                    className="group-hover:scale-105 transition-transform duration-500 ease-in-out"
                    data-ai-hint={product.imageHint}
                  />
                </div>
                <CardContent className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <CardTitle className="text-lg font-bold font-headline mb-2">{product.name}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground mb-4">
                      {product.name} - A comfortable and durable choice.
                    </CardDescription>
                    <div className="flex items-center gap-2 mb-4">
                      Color:
                      <div className="flex gap-1">
                        {product.colors.map((color) => (
                          <span key={color} className="inline-block w-4 h-4 rounded-full border border-muted/50" style={{ backgroundColor: color }}></span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      Size:
                      <div className="flex gap-1">
                        {product.sizes.map((size) => (
                          <Button key={size} variant="outline" size="sm" className="text-xs">{size}</Button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-muted/20">
                    <span className="text-lg font-bold font-headline text-primary">${product.price}.00</span>
                    <Button size="sm" className="font-medium text-xs px-4" onClick={() => alert('Added to cart!')}>
                      Add To Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 10: Customer Testimonials */}
        <section id="testimonials" className="py-24 px-6 bg-gradient-to-br from-black to-background/80">
          <div className="text-center mb-16">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold font-headline mb-4 text-primary"
            >
              What Our Customers Say
            </motion.h2>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground/80"
            >
              Hear from happy customers who love NetWear Studio.
            </motion.p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            plugins={[]}
            className="w-full max-w-7xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                  <Card className="relative glassmorphism rounded-xl border border-white/10 shadow-xl p-6 animate-on-scroll">
                    <div className="absolute top-4 right-4">
                      <StarHalf className="h-6 w-6 text-primary fill-current" />
                    </div>
                    <CardContent className="p-0 flex flex-col items-center text-center">
                      <Image
                        src={testimonial.photo}
                        alt={testimonial.name}
                        width={60}
                        height={60}
                        className="rounded-full mb-4 border-2 border-primary/50"
                        data-ai-hint={testimonial.photoHint}
                      />
                      <p className="text-lg text-muted-foreground/90 mb-4 italic">"{testimonial.text}"</p>
                      <div className="flex items-center gap-2 mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-current text-primary" />
                        ))}
                        {testimonial.rating % 1 !== 0 && <StarHalf className="h-5 w-5 fill-current text-primary" />}
                      </div>
                      <p className="text-foreground font-semibold">{testimonial.name}</p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white" />
          </Carousel>
        </section>

        {/* Section 11: Statistics Bar */}
        <section className="py-16 px-6 bg-primary text-primary-foreground">
          <div className="flex flex-wrap justify-around max-w-7xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center m-4">
                <motion.h3
                  className="text-5xl font-bold font-headline"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: Math.random() * 0.4 }}
                  viewport={{ once: true }}
                >
                  {stat.value}
                </motion.h3>
                <p className="text-lg font-medium opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 12: Mobile App Banner */}
        <section id="mobile-app" className="py-24 px-6">
          <div className="max-w-7xl mx-auto bg-gradient-to-br from-accent/10 to-transparent rounded-3xl shadow-lg overflow-hidden border border-muted/20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -50 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-10 text-center lg:text-left"
            >
              <h2 className="text-5xl font-bold font-headline leading-tight mb-6">
                Design Anywhere. <br /> Order Anytime.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
                Take your creativity on the go with the NetWear Studio mobile app.
              </p>
              <div className="flex justify-center lg:justify-start gap-4">
                <Button size="lg" className="text-base font-semibold" onClick={() => alert('Open App Store!')}>
                  App Store
                </Button>
                <Button size="lg" variant="outline" className="text-base font-semibold" onClick={() => alert('Open Google Play!')}>
                  Google Play
                </Button>
              </div>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 50 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-10 flex justify-center"
            >
              <Image
                src={mobileAppMockup.imageUrl}
                alt="Mobile App Mockup"
                width={350}
                height={600}
                className="rounded-lg shadow-xl border-4 border-muted/30"
                data-ai-hint={mobileAppMockup.imageHint}
              />
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 px-6 bg-black text-white/80">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-lg font-bold font-headline mb-4 text-white">{col.title}</h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="hover:text-primary transition-colors duration-200">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 pt-8 border-t border-white/20 text-center text-sm text-white/60">
            © {new Date().getFullYear()} NetWear Studio. All rights reserved.
          </div>
        </footer>

        {/* Sidebar Component */}
        <Sidebar collapsible="offcanvas" side="left">
          <SidebarHeader className="p-4 border-b border-sidebar-border">
            <div className="flex items-center justify-between">
              <motion.div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('#hero')} data-ai-hint="logo netwear studio">
                <Image src="/logo.svg" alt="NetWear Studio Logo" width={25} height={25} priority />
                <span className="text-lg font-bold font-headline">NetWear Studio</span>
              </motion.div>
              <SidebarTrigger />
            </div>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    isActive={activeNavItem === item.name}
                    onClick={() => {
                      scrollToSection(item.href);
                      // Close sidebar if it's open (mobile)
                      const sidebarProvider = document.querySelector('[data-sidebar="sidebar"]');
                      if (sidebarProvider && window.getComputedStyle(sidebarProvider).display !== 'none') {
                         const sidebarTriggerButton = sidebarProvider.closest('[data-sidebar="sidebar"]')?.querySelector('[data-sidebar="trigger"]');
                         if (sidebarTriggerButton instanceof HTMLElement) {
                            sidebarTriggerButton.click(); // Simulate click to close mobile sidebar
                         }
                      }
                    }}
                  >
                    {item.name}
                    {activeNavItem === item.name && <ChevronRight className="h-4 w-4 ml-auto text-sidebar-accent-foreground" />}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>Quick Actions</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => alert('Navigate to Search')}>
                      <Search className="h-4 w-4" /> Search
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => alert('Navigate to Cart')}>
                      <ShoppingCart className="h-4 w-4" /> Cart
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => alert('Navigate to Profile')}>
                      <User className="h-4 w-4" /> Profile
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                   {/* AI Assistant Item in Sidebar */}
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => setIsAiModalOpen(true)}>
                      <Sparkles className="h-4 w-4" /> AI Assistant
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-sidebar-border mt-auto">
            <div className="text-xs text-sidebar-foreground/70 text-center">
              © {new Date().getFullYear()} NetWear Studio.
            </div>
          </SidebarFooter>
        </Sidebar>

        {/* AI Design Assistant Modal */}
        <Dialog open={isAiModalOpen} onOpenChange={setIsAiModalOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>AI Design Assistant</DialogTitle>
              <DialogDescription>
                Get inspired! Describe your desired apparel concept, and our AI will generate a creative idea.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={aiDesignForm.handleSubmit(handleGenerateConcept)}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="ai-prompt">Concept Description</Label>
                  <Textarea
                    id="ai-prompt"
                    placeholder="e.g., A futuristic cyberpunk jersey with neon accents and geometric patterns"
                    {...aiDesignForm.register("prompt")}
                    className="resize-none"
                    rows={3}
                    disabled={isLoadingAi}
                  />
                  {aiDesignForm.formState.errors.prompt && (
                    <p className="text-sm font-medium text-destructive">
                      {aiDesignForm.formState.errors.prompt.message}
                    </p>
                  )}
                </div>
                {aiConcept && (
                  <div className="grid gap-2">
                    <Label htmlFor="ai-concept-result">AI Generated Concept</Label>
                    <div
                      id="ai-concept-result"
                      className="p-3 rounded-md border border-muted/30 bg-secondary/30 text-sm text-muted-foreground"
                    >
                      {isLoadingAi ? (
                        <div className="flex items-center gap-2">
                          <svg className="h-5 w-5 animate-spin text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V3.55a9.045 9.045 0 00-4.376-.952 9.045 9.045 0 00-4.376.952L0 12m0 0a9.045 9.045 0 001.829 5.178a9.045 9.045 0 004.376.952 8 8 0 018-8v-3.55"></path>
                          </svg>
                          Generating...
                        </div>
                      ) : (
                        aiConcept
                      )}
                    </div>
                  </div>
                )}
              </div>
              <DialogFooter className="pt-4">
                <DialogTrigger asChild>
                  <Button type="button" variant="secondary">Cancel</Button>
                </DialogTrigger>
                <Button type="submit" disabled={isLoadingAi}>
                  {isLoadingAi ? 'Generating...' : 'Generate Concept'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

      </div>
    </SidebarProvider>
  );
};

export default Homepage;
