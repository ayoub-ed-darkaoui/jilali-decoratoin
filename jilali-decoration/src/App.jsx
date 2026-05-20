import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
	FaFacebookF,
	FaInstagram,
	FaQuoteLeft,
	FaStar,
	FaWhatsapp,
} from 'react-icons/fa6'
import {
	FiArrowRight,
	FiCheckCircle,
	FiClock,
	FiCompass,
	FiGrid,
	FiHome,
	FiLayers,
	FiMail,
	FiMapPin,
	FiMenu,
	FiMoon,
	FiPhone,
	FiShield,
	FiSun,
	FiTag,
	FiTruck,
	FiUser,
	FiX,
} from 'react-icons/fi'

const WHATSAPP_NUMBER = '212674615918'

const serviceCards = [
	{ icon: FiHome },
	{ icon: FiCompass },
	{ icon: FiGrid },
	{ icon: FiLayers },
	{ icon: FiShield },
	{ icon: FiTag },
	{ icon: FiTruck },
]

const decorationCards = [
	{
		image:
			'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
	},
	{
		image:
			'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
	},
	{
		image:
			'./image.png',
	},
	{
		image:
			'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
	},
	{
		image:
			'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
	},
	{
		image:
			'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
	},
]

const galleryCards = [
	{
		image:
			'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
	},
	{
		image:
			'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
	},
	{
		image:
			'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
	},
	{
		image:
			'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
	},
	{
		image:
			'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
	},
	{
		image:
			'https://images.unsplash.com/photo-1462804993656-fac4ff489837?auto=format&fit=crop&w=900&q=80',
	},
]

const beforeAfterProjects = [
	{
		before:
			'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
		after:
			'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
	},
	{
		before:
			'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
		after:
			'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
	},
]

const content = {
	fr: {
		language: 'fr',
		dir: 'ltr',
		seoTitle: 'Jilali Décoration | Peinture & Décoration Haut de Gamme',
		brand: 'Jilali Décoration',
		brandTagline: 'Atelier artisanal haut de gamme',
		languageSwitcherInactive: 'Français',
		languageSwitcherActive: 'العربية',
		themeLight: 'Mode lumière',
		themeDark: 'Mode nuit',
		menuOpenLabel: 'Ouvrir le menu',
		menuCloseLabel: 'Fermer le menu',
		nav: ['Services', 'Décoration', 'Galerie', 'À propos', 'Contact'],
		navAnchors: ['services', 'decoration', 'gallery', 'about', 'contact'],
		headerCta: 'Demander un devis',
		hero: {
			badge: 'Maroc  · peinture & décoration haut de gamme',
			title: 'Jilali Peinture & Décoration Haut de Gamme',
			subtitle:
				'Artisan professionnel en finition intérieure et extérieure, avec une exigence de rendu, de propreté et de durabilité digne des plus belles adresses.',
			facts: ['Expertise peinture & décoration', 'Interventions Maroc ', 'Finitions haut de gamme'],
			primaryCta: 'Demander un devis',
			secondaryCta: 'Voir nos réalisations',
			stats: [
				{ value: '24h', label: 'réponse rapide' },
				{ value: '100%', label: 'devis sur mesure' },
				{ value: 'Haut de gamme', label: 'finitions soignées' },
			],
			signatureLabel: 'Signature artisanale',
			signatureTitle: 'Des murs qui deviennent des pièces d’architecture.',
			signatureText:
				'Peintures nobles, effets décoratifs et préparation minutieuse des surfaces pour un résultat propre, stable et durable.',
			projectLabel: 'Projet en cours',
			projectTitle: 'Villa contemporaine',
			projectText: 'Préparation, sous-couche, peinture satinée et finitions décoratives.',
			responsivenessLabel: 'Réactivité',
			responsivenessValue: 'Devis sous 24h',
			studioLabel: 'Studio haut de gamme',
			availabilityLabel: 'Disponible sur devis',
			status7: '7+',
			status7Label: 'finitions décoratives',
			status100: '100%',
			status100Label: 'travail soigné',
			statusRegion: 'Maroc  ',
			statusRegionLabel: 'interventions ciblées',
		},
		services: {
			eyebrow: 'Services',
			title: 'Un savoir-faire complet pour les intérieurs exigeants.',
			description:
				'Chaque prestation est pensée pour livrer un rendu haut de gamme, propre et cohérent avec l’esthétique des lieux, qu’il s’agisse d’une villa, d’un appartement ou d’un espace professionnel.',
			items: [
				{ title: 'Peinture intérieure', text: 'Murs, plafonds et boiseries traités avec des finitions nettes, durables et raffinées.' },
				{ title: 'Peinture extérieure', text: 'Protection des façades avec une tenue parfaite face au soleil, à l’humidité et au temps.' },
				{ title: 'Décoration murale', text: 'Mise en scène des volumes avec des rendus élégants, architecturaux et contemporains.' },
				{ title: 'Effet béton ciré', text: 'Un style minéral sobre pour des espaces modernes, épurés et hautement sophistiqués.' },
				{ title: 'Tadelakt', text: 'Une finition artisanale marocaine, douce au toucher et noble dans sa profondeur.' },
				{ title: 'Stucco / effets décoratifs', text: 'Des matières prestigieuses pour créer une ambiance unique et authentique.' },
				{ title: 'Papier peint', text: 'Pose précise de revêtements décoratifs pour structurer et sublimer chaque mur.' },
			],
			glowTag: 'Aura minimale',
		},
		decoration: {
			eyebrow: 'Types de décoration',
			title: 'Des finitions signatures qui donnent du relief à l’espace.',
			description:
				'Les matières et effets décoratifs sont sélectionnés pour sublimer la lumière, enrichir la perception des volumes et apporter une identité forte à chaque projet.',
			badge: 'Finition haut de gamme',
			items: [
				{ title: 'Effet marbre', description: 'Un rendu luxueux et poli qui apporte de la profondeur aux intérieurs haut de gamme.' },
				{ title: 'Peinture à l’huile', description: 'Une finition riche, dense et résistante pour les espaces de réception et les boiseries.' },
				{ title: 'Finition satinée', description: 'Un équilibre subtil entre lumière, douceur visuelle et entretien facile au quotidien.' },
				{ title: 'Enduit décoratif', description: 'Des textures maîtrisées pour transformer un mur simple en pièce de caractère.' },
				{ title: 'Sticko mural', description: 'Des compositions décoratives contemporaines pour personnaliser un salon ou une chambre.' },
				{ title: 'Effet velours', description: 'Une matière douce et enveloppante qui diffuse la lumière avec élégance.' },
			],
		},
		gallery: {
			eyebrow: 'Galerie',
			title: 'Des chantiers pensés pour inspirer confiance au premier regard.',
			description:
				'Le cœur de l’expérience visuelle repose sur des images réelles, une composition généreuse et un avant/après interactif pour montrer la différence de niveau.',
			sideEyebrow: 'Sélection chantier',
			sideTitle: 'Sélection haut de gamme',
			sideBadge: 'Projets réels',
			before: 'Avant',
			after: 'Après',
			compare: 'Comparer',
			projects: [
				{ title: 'Villa contemporaine', category: 'Peinture satinée' },
				{ title: 'Suite haut de gamme', category: 'Enduit décoratif' },
				{ title: 'Salon signature', category: 'Effet marbre' },
				{ title: 'Façade raffinée', category: 'Peinture extérieure' },
				{ title: 'Bureau design', category: 'Effet béton ciré' },
				{ title: 'Entrée élégante', category: 'Tadelakt' },
			],
			beforeAfter: [
				{ title: 'Rafraîchissement salon', description: 'De la surface terne à une ambiance lumineuse et structurée.' },
				{ title: 'Façade rénovée', description: 'Une enveloppe extérieure modernisée avec des teintes minérales élégantes.' },
			],
		},
		about: {
			eyebrow: 'À propos',
			title: 'Une équipe guidée par le goût du détail et le respect du chantier.',
			description:
				'Nous intervenons avec une approche claire: préparer parfaitement, exécuter proprement et livrer une finition qui valorise immédiatement l’espace.',
			points: [
				'Plus de contrôle sur la préparation des supports',
				'Sélection de matières adaptées au climat et à l’usage',
				'Coordination fluide avec architectes et décorateurs',
				'Suivi précis jusqu’à la réception finale',
			],
			stats: [
				{ value: '100%', label: 'devis détaillés et transparents', icon: FiShield },
				{ value: '24h', label: 'pour une réponse initiale', icon: FiClock },
				{ value: '5 étapes', label: 'pour un chantier maîtrisé', icon: FiLayers },
				{ value: 'Sur mesure', label: 'pour chaque atmosphère', icon: FiUser },
			],
		},
		process: {
			eyebrow: 'Process',
			title: 'Un déroulé clair, rassurant et parfaitement exécuté.',
			description:
				'Le parcours client reste simple: diagnostic, devis, préparation, application et livraison. Une timeline élégante permet de visualiser l’ensemble du processus.',
			steps: ['Visite & conseil', 'Devis gratuit', 'Préparation des surfaces', 'Application peinture', 'Finition & livraison'],
		},
		testimonials: {
			eyebrow: 'Témoignages',
			title: 'Des clients qui recherchent avant tout la confiance et la régularité.',
			description:
				'Les retours sont volontairement sobres, car dans ce type de métier la qualité du travail et le respect des lieux comptent plus que tout.',
			items: [
				{ name: 'Nadia B.', role: 'Propriétaire de villa', quote: 'Un travail extrêmement propre, un conseil précis et un rendu final vraiment haut de gamme.' },
				{ name: 'Youssef M.', role: 'Architecte d’intérieur', quote: 'L’équipe comprend très vite le niveau d’exigence attendu et livre des finitions irréprochables.' },
				{ name: 'Sara R.', role: 'Projet résidentiel', quote: 'Ponctualité, sérieux et goût du détail. Le chantier a été conduit avec beaucoup de professionnalisme.' },
				{ name: 'Hicham A.', role: 'Commerce haut de gamme', quote: 'La transformation de notre espace a renforcé immédiatement notre image de marque.' },
			],
		},
		contact: {
			eyebrow: 'Contact',
			title: 'Parlez-nous de votre projet.',
			description:
				'Un message, une visite, puis un devis clair. Nous répondons rapidement et proposons une approche adaptée au chantier et au niveau de finition attendu.',
			form: {
				name: 'Nom',
				phone: 'Téléphone',
				message: 'Message',
				namePlaceholder: 'Votre nom',
				phonePlaceholder: '+212 6 00 00 00 00',
				messagePlaceholder: 'Décrivez votre projet, la surface, les délais ou la finition souhaitée.',
				submit: 'Ouvrir WhatsApp',
				direct: 'WhatsApp direct',
			},
			info: {
				eyebrow: 'Rapide & direct',
				title: 'Contact immédiat',
				description: 'Nous privilégions une communication simple et fluide pour gagner du temps et avancer rapidement sur votre projet.',
				phoneLabel: 'Téléphone',
				phoneValue: '+212 6 00 00 00 00',
				locationLabel: 'Localisation',
				locationValue: 'Casablanca, Maroc · déplacement sur chantier',
				responseLabel: 'Réponse',
				responseValue: 'Sous 24 heures',
			},
			message: {
				eyebrow: 'Message clé',
				title: 'Nous transformons les surfaces en signature visuelle.',
				description:
					'Chaque détail compte: la préparation, la texture, la lumière et la régularité du geste. C’est ce qui donne au projet sa valeur perçue.',
			},
		},
		footer: {
			description: 'Peinture & décoration haut de gamme pour intérieurs et façades raffinés.',
			copyright: '© 2026 Jilali Décoration. Tous droits réservés.',
		},
		whatsappMessage:
			'Bonjour, je souhaite un devis pour mon projet de peinture et décoration.\n\nNom: {name}\nTéléphone: {phone}\nMessage: {message}',
	},
	ar: {
		language: 'ar',
		dir: 'rtl',
		seoTitle: 'Jilali Décoration | صباغة وديكور احترافي فاخر',
		brand: 'جلالي للديكور',
		brandTagline: 'استوديو حرفي فاخر',
		languageSwitcherInactive: 'Français',
		languageSwitcherActive: 'العربية',
		themeLight: 'وضع الإضاءة',
		themeDark: 'الوضع الليلي',
		menuOpenLabel: 'فتح القائمة',
		menuCloseLabel: 'إغلاق القائمة',
		nav: ['الخدمات', 'الديكور', 'المعرض', 'من نحن', 'تواصل'],
		navAnchors: ['services', 'decoration', 'gallery', 'about', 'contact'],
		headerCta: 'اطلب معاينة',
		hero: {
			badge: 'المغرب  · صباغة وديكور فاخر',
			title: 'جلالي صباغة وديكور احترافي فاخر',
			subtitle:
				'حرفية متقنة في التشطيبات الداخلية والخارجية، بمعايير عالية في التنفيذ والنظافة والمتانة تليق بأفخم المساحات.',
			facts: ['خبرة في الصباغة والديكور', 'خدمة في المغرب ', 'تشطيبات فاخرة'],
			primaryCta: 'اطلب معاينة',
			secondaryCta: 'شاهد أعمالنا',
			stats: [
				{ value: '24 ساعة', label: 'استجابة سريعة' },
				{ value: '100%', label: 'عرض مخصص' },
				{ value: 'فاخر', label: 'تشطيبات متقنة' },
			],
			signatureLabel: 'اللمسة الحرفية',
			signatureTitle: 'جدران تتحول إلى عناصر معمارية.',
			signatureText:
				'دهانات راقية، تأثيرات زخرفية، وتحضير دقيق للأسطح للحصول على نتيجة نظيفة وثابتة وطويلة الأمد.',
			projectLabel: 'مشروع حالي',
			projectTitle: 'فيلا معاصرة',
			projectText: 'تحضير، طبقة أساس، صباغة ساتانية، ولمسات زخرفية.',
			responsivenessLabel: 'الاستجابة',
			responsivenessValue: 'عرض خلال 24 ساعة',
			studioLabel: 'استوديو فاخر',
			availabilityLabel: 'متاح حسب العرض',
			status7: '7+',
			status7Label: 'لمسات زخرفية',
			status100: '100%',
			status100Label: 'عمل متقن',
			statusRegion: 'المغرب ',
			statusRegionLabel: 'تنفيذ انتقائي',
		},
		services: {
			eyebrow: 'الخدمات',
			title: 'خبرة متكاملة للمساحات التي تبحث عن التميز.',
			description:
				'كل خدمة مصممة لتمنح نتيجة راقية ونظيفة ومتناغمة مع هوية المكان، سواء كان فيلا أو شقة أو مساحة مهنية.',
			items: [
				{ title: 'صباغة داخلية', text: 'الجدران والأسقف والنجارة بلمسات دقيقة، متينة وراقية.' },
				{ title: 'صباغة خارجية', text: 'حماية الواجهات مع ثبات ممتاز أمام الشمس والرطوبة وتقلبات الوقت.' },
				{ title: 'ديكور جداري', text: 'تنسيق الأحجام والفراغات بروح معمارية معاصرة وأنيقة.' },
				{ title: 'تأثير الخرسانة المصقولة', text: 'أسلوب معدني هادئ للمساحات الحديثة، النظيفة، والراقية للغاية.' },
				{ title: 'تادلاكت', text: 'لمسة مغربية حرفية ناعمة الملمس وعميقة في حضورها البصري.' },
				{ title: 'ستوكو / تأثيرات زخرفية', text: 'مواد فاخرة تمنح المكان هوية خاصة وأصالة واضحة.' },
				{ title: 'ورق جدران', text: 'تركيب دقيق لكسوات زخرفية تضيف شخصية وتميّزًا لكل جدار.' },
			],
			glowTag: 'لمسة هادئة',
		},
		decoration: {
			eyebrow: 'أنواع الديكور',
			title: 'تشطيبات مميزة تمنح المساحة عمقًا وحضورًا.',
			description:
				'تم اختيار المواد والتأثيرات الزخرفية لتجميل الضوء، وإبراز الأحجام، ومنح كل مشروع هوية قوية ومميزة.',
			badge: 'تشطيب فاخر',
			items: [
				{ title: 'تأثير الرخام', description: 'مظهر فاخر ومصقول يضيف عمقًا وأناقة للمساحات الراقية.' },
				{ title: 'صباغة زيتية', description: 'تشطيب غني وكثيف ومتين للمجالس والنجارة والمناطق المميزة.' },
				{ title: 'لمسة ساتان', description: 'توازن دقيق بين الإضاءة والنعومة البصرية وسهولة الصيانة.' },
				{ title: 'لياسة زخرفية', description: 'ملمس مضبوط يحول الجدار العادي إلى عنصر يحمل شخصية.' },
				{ title: 'ستيكر جداري', description: 'تكوينات زخرفية معاصرة تمنح الصالون أو الغرفة هوية خاصة.' },
				{ title: 'تأثير مخملي', description: 'مادة ناعمة تحتضن الضوء وتوزعه بلمسة أنيقة ودافئة.' },
			],
		},
		gallery: {
			eyebrow: 'المعرض',
			title: 'مشاريع صُممت لتمنح الثقة منذ النظرة الأولى.',
			description:
				'تجربة العرض تقوم على صور حقيقية، وتكوين بصري غني، ومقارنة قبل وبعد تبيّن فرق المستوى بوضوح.',
			sideEyebrow: 'اختيار المشاريع',
			sideTitle: 'مشاريع حقيقية',
			sideBadge: 'أعمال واقعية',
			before: 'قبل',
			after: 'بعد',
			compare: 'مقارنة',
			projects: [
				{ title: 'فيلا معاصرة', category: 'صباغة ساتانية' },
				{ title: 'جناح فاخر', category: 'لياسة زخرفية' },
				{ title: 'صالون مميز', category: 'تأثير الرخام' },
				{ title: 'واجهة راقية', category: 'صباغة خارجية' },
				{ title: 'مكتب تصميم', category: 'تأثير الخرسانة المصقولة' },
				{ title: 'مدخل أنيق', category: 'تادلاكت' },
			],
			beforeAfter: [
				{ title: 'تجديد صالون', description: 'من سطح باهت إلى جو مضيء ومنظم.' },
				{ title: 'واجهة مجددة', description: 'غلاف خارجي حديث بلمسات معدنية راقية.' },
			],
		},
		about: {
			eyebrow: 'من نحن',
			title: 'فريق يقوده حب التفاصيل واحترام مكان العمل.',
			description:
				'نعمل بمنهج واضح: تحضير دقيق، تنفيذ نظيف، وتسليم نهائي يرفع قيمة المكان بصريًا فورًا.',
			points: [
				'تحكم أكبر في تحضير الأسطح',
				'اختيار مواد مناسبة للمناخ والاستخدام',
				'تنسيق سلس مع المعماريين والمصممين',
				'متابعة دقيقة حتى الاستلام النهائي',
			],
			stats: [
				{ value: '100%', label: 'عرض تفصيلي وشفاف', icon: FiShield },
				{ value: '24 ساعة', label: 'للرد الأولي', icon: FiClock },
				{ value: '5 مراحل', label: 'لتحكم كامل في المشروع', icon: FiLayers },
				{ value: 'مفصل', label: 'لكل جو ومساحة', icon: FiUser },
			],
		},
		process: {
			eyebrow: 'المنهج',
			title: 'مسار واضح ومطمئن ومنفذ بإتقان.',
			description:
				'رحلة العميل بسيطة: تشخيص، عرض، تحضير، تطبيق، وتسليم. خط زمني أنيق يساعد على تصور جميع المراحل.',
			steps: ['زيارة واستشارة', 'عرض سعر مجاني', 'تحضير الأسطح', 'تطبيق الصباغة', 'اللمسة النهائية والتسليم'],
		},
		testimonials: {
			eyebrow: 'آراء العملاء',
			title: 'عملاء يبحثون قبل كل شيء عن الثقة والانتظام.',
			description:
				'الآراء هنا مختصرة لأن جودة التنفيذ واحترام المكان أهم من أي وصف إضافي.',
			items: [
				{ name: 'نادية ب.', role: 'مالكة فيلا', quote: 'عمل نظيف جدًا، استشارة دقيقة، ونتيجة نهائية بمستوى فاخر فعلًا.' },
				{ name: 'يوسف م.', role: 'مهندس داخلي', quote: 'الفريق يفهم بسرعة مستوى المتطلبات وينجز تشطيبات بلا أي ملاحظات.' },
				{ name: 'سارة ر.', role: 'مشروع سكني', quote: 'الالتزام، الجدية، والانتباه للتفاصيل كانت واضحة طوال مدة المشروع.' },
				{ name: 'هشام أ.', role: 'تجارة راقية', quote: 'تحول المساحة عزز صورة العلامة التجارية لدينا بشكل فوري.' },
			],
		},
		contact: {
			eyebrow: 'تواصل',
			title: 'تحدثوا إلينا عن مشروعكم.',
			description:
				'رسالة واحدة، ثم معاينة، ثم عرض واضح. نرد بسرعة ونقترح أسلوبًا يناسب طبيعة المشروع ومستوى التشطيب المطلوب.',
			form: {
				name: 'الاسم',
				phone: 'الهاتف',
				message: 'الرسالة',
				namePlaceholder: 'اسمك',
				phonePlaceholder: '+212 6 00 00 00 00',
				messagePlaceholder: 'صف مشروعك، المساحة، المدة أو التشطيب الذي تريده.',
				submit: 'فتح واتساب',
				direct: 'واتساب مباشر',
			},
			info: {
				eyebrow: 'سريع ومباشر',
				title: 'تواصل فوري',
				description: 'نفضّل تواصلًا بسيطًا ومرنًا لتوفير الوقت والانطلاق بسرعة في المشروع.',
				phoneLabel: 'الهاتف',
				phoneValue: '+212 6 00 00 00 00',
				locationLabel: 'الموقع',
				locationValue: 'الدار البيضاء، المغرب · تنقل إلى موقع المشروع',
				responseLabel: 'الرد',
				responseValue: 'خلال 24 ساعة',
			},
			message: {
				eyebrow: 'رسالة أساسية',
				title: 'نحوّل الأسطح إلى توقيع بصري.',
				description:
					'كل تفصيل مهم: التحضير، الملمس، الإضاءة، وانتظام الحركة. هذا ما يمنح المشروع قيمته البصرية الحقيقية.',
			},
		},
		footer: {
			description: 'صباغة وديكور احترافي فاخر للمساحات الداخلية والواجهات الراقية.',
			copyright: '© 2026 جلالي للديكور. جميع الحقوق محفوظة.',
		},
		whatsappMessage:
			'مرحبًا، أود الحصول على عرض سعر لمشروع الصباغة والديكور.\n\nالاسم: {name}\nالهاتف: {phone}\nالرسالة: {message}',
	},
}

const fadeUp = {
	hidden: { opacity: 0, y: 22 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.7, ease: 'easeOut' },
	},
}

const stagger = {
	hidden: {},
	visible: {
		transition: {
			staggerChildren: 0.12,
		},
	},
}

const artisanPortrait = 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80'

function SectionHeading({ eyebrow, title, description, align = 'left', isRTL = false }) {
	const alignment =
		align === 'center'
			? 'mx-auto text-center items-center'
			: isRTL
				? 'text-right items-end'
				: 'text-left items-start'

	return (
		<motion.div variants={fadeUp} className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
			<span className="inline-flex items-center gap-2 rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-[var(--page-muted)] shadow-sm">
				{eyebrow}
			</span>
			<h2 className="font-display text-4xl font-bold tracking-tight text-[var(--page-text)] sm:text-5xl">
				{title}
			</h2>
			<p className="max-w-2xl text-base leading-8 text-[var(--page-muted)] sm:text-lg">{description}</p>
		</motion.div>
	)
}

function BeforeAfterSlider({ title, description, before, after, copy, isRTL }) {
	const [position, setPosition] = useState(56)
	const startSide = isRTL ? 'right' : 'left'
	const comparePosition = `calc(${position}% - 3rem)`

	return (
		<div className="soft-panel relative overflow-hidden rounded-[2rem]">
			<div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem]">
				<img src={before} alt={`${title} ${copy.before}`} className="absolute inset-0 h-full w-full object-cover object-center" />
				<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
				<div className="absolute inset-y-0 overflow-hidden border-r border-white/40 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]" style={{ [startSide]: 0, width: `${position}%` }}>
					<img src={after} alt={`${title} ${copy.after}`} className="h-full w-full object-cover object-center" />
				</div>
				<div className="absolute top-1/2 h-full w-px -translate-y-1/2 bg-white/90" style={{ [startSide]: `${position}%` }} />
				<div className="absolute top-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#0f0f0f] shadow-lg" style={{ [startSide]: comparePosition }}>
					{copy.compare}
				</div>
				<div className={`absolute top-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white backdrop-blur ${isRTL ? 'right-5' : 'left-5'}`}>
					{copy.before}
				</div>
				<div className={`absolute top-5 rounded-full border border-white/20 bg-[var(--page-accent)]/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#0f0f0f] backdrop-blur ${isRTL ? 'left-5' : 'right-5'}`}>
					{copy.after}
				</div>
				<div className="absolute inset-x-0 bottom-0 space-y-4 p-5 text-white">
					<div>
						<h3 className="font-display text-2xl font-bold">{title}</h3>
						<p className="mt-2 max-w-md text-sm leading-6 text-white/80">{description}</p>
					</div>
					<motion.input type="range" min="0" max="100" value={position} dir={isRTL ? 'rtl' : 'ltr'} onChange={(event) => setPosition(Number(event.target.value))} className="range-luxury w-full" />
				</div>
			</div>
		</div>
	)
}

function ArtisanShowcase({ copy }) {
	const pointerX = useMotionValue(0)
	const pointerY = useMotionValue(0)
	const smoothX = useSpring(pointerX, { stiffness: 90, damping: 18, mass: 0.8 })
	const smoothY = useSpring(pointerY, { stiffness: 90, damping: 18, mass: 0.8 })
	const rotateY = useTransform(smoothX, [-24, 24], [-6, 6])
	const rotateX = useTransform(smoothY, [-24, 24], [5, -5])

	const handlePointerMove = (event) => {
		const rect = event.currentTarget.getBoundingClientRect()
		const nextX = ((event.clientX - rect.left) / rect.width - 0.5) * 24
		const nextY = ((event.clientY - rect.top) / rect.height - 0.5) * 24

		pointerX.set(nextX)
		pointerY.set(nextY)
	}

	const handlePointerLeave = () => {
		pointerX.set(0)
		pointerY.set(0)
	}

	return (
		<motion.div initial={{ opacity: 0, scale: 0.96, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.85, ease: 'easeOut' }} className="relative">
			<div className="hero-texture hero-panel relative min-h-[680px] overflow-hidden rounded-[2.5rem] border border-white/10 p-4 shadow-[0_30px_100px_rgba(15,15,15,0.28)]">
				<motion.div animate={{ opacity: [0.45, 0.8, 0.45], scale: [1, 1.04, 1] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,169,107,0.24),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_24%)]" />
				<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_28%,rgba(0,0,0,0.18))]" />
				<motion.div animate={{ x: [0, 10, 0], y: [0, -12, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute -right-10 top-8 h-44 w-44 rounded-full bg-[var(--page-accent)]/12 blur-3xl" />
				<motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute left-8 top-20 h-24 w-1 rounded-full bg-gradient-to-b from-transparent via-[var(--page-accent)]/80 to-transparent opacity-70" />

				<motion.div onMouseMove={handlePointerMove} onMouseLeave={handlePointerLeave} style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative flex h-full min-h-[652px] flex-col gap-5 overflow-hidden rounded-[2rem] border border-white/10 bg-[#120f0d]/92 p-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] [perspective:1400px]">
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,169,107,0.2),transparent_30%),radial-gradient(circle_at_left_center,rgba(255,255,255,0.06),transparent_28%)] opacity-80" />
					<div className="absolute inset-0 bg-[url('/khayal.png')] bg-cover bg-center opacity-12 mix-blend-screen" />
					<div className="relative grid flex-1 gap-5 lg:grid-cols-[0.82fr_1.18fr]">
						<div className="flex flex-col justify-between gap-4">
							<div className="space-y-4">
								<div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/78 backdrop-blur">
									{copy.studioLabel}
								</div>
								<div className="soft-panel rounded-[1.7rem] border-white/10 bg-black/25 p-5 text-white">
									<p className="text-xs uppercase tracking-[0.28em] text-white/60">{copy.signatureLabel}</p>
									<p className="mt-4 font-display text-3xl font-bold leading-tight">{copy.signatureTitle}</p>
									<p className="mt-4 text-sm leading-7 text-white/75">{copy.signatureText}</p>
								</div>
							</div>

							<div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
								{[
									[copy.status7, copy.status7Label],
									[copy.status100, copy.status100Label],
									[copy.statusRegion, copy.statusRegionLabel],
								].map(([value, label]) => (
									<div key={label} className="rounded-[1.4rem] border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
										<p className="font-display text-2xl font-bold text-white">{value}</p>
										<p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-white/65">{label}</p>
									</div>
								))}
							</div>
						</div>

						<div className="relative flex min-h-[620px] items-stretch">
							<motion.div animate={{ opacity: [0.45, 0.75, 0.45], scale: [1, 1.02, 1] }} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute -inset-3 rounded-[2.35rem] bg-[radial-gradient(circle_at_center,rgba(200,169,107,0.2),transparent_70%)] blur-2xl hero-glow" />
							<motion.div animate={{ x: [0, 14, 0], y: [0, -10, 0] }} transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute left-4 top-8 z-20 rounded-full border border-white/12 bg-black/35 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 backdrop-blur">
								{copy.projectLabel}
							</motion.div>
							<motion.div animate={{ x: [0, -10, 0], y: [0, 8, 0] }} transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute right-4 top-8 z-20 rounded-full border border-[var(--page-accent)]/35 bg-[var(--page-accent)]/14 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[var(--page-accent)] backdrop-blur">
								{copy.availabilityLabel}
							</motion.div>
							<motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute left-6 top-1/2 z-20 hidden h-24 w-24 -translate-y-1/2 rounded-[1.4rem] border border-white/14 bg-white/8 backdrop-blur-md lg:block" />
							<motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute right-8 bottom-24 z-20 hidden h-14 w-14 rounded-full border border-white/12 bg-white/10 backdrop-blur-sm lg:block" />

							<div className="relative h-full w-full overflow-hidden rounded-[2.1rem] border border-white/10 bg-[#171310] shadow-[0_18px_50px_rgba(0,0,0,0.3)]">
								<motion.img initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: 'easeOut' }} src={artisanPortrait} alt="Professional painter and decorator portrait" className="h-full w-full object-cover object-[center_20%] brightness-[0.95] contrast-[1.05]" />
								<div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/78 via-[#0f0f0f]/14 to-transparent" />
								<motion.div initial={{ opacity: 0, scaleX: 0.15, x: -80 }} animate={{ opacity: 1, scaleX: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }} className="hero-reveal absolute inset-y-0 left-[-10%] w-[56%] origin-left skew-x-[-14deg] bg-[linear-gradient(120deg,transparent_18%,rgba(255,255,255,0.22)_46%,rgba(200,169,107,0.18)_52%,transparent_74%)] opacity-75 mix-blend-screen" />
								<div className="absolute inset-0 bg-[url('/khayal.png')] bg-cover bg-center opacity-10 mix-blend-soft-light" />

								<div className="pointer-events-none absolute left-5 top-1/2 h-[3px] w-[42%] rounded-full bg-gradient-to-r from-transparent via-[var(--page-accent)]/85 to-transparent hero-float" />
								<div className="pointer-events-none absolute right-8 top-[30%] h-12 w-12 rotate-12 rounded-[1.25rem] border border-white/12 bg-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.18)] backdrop-blur-sm hero-float" />
								<div className="pointer-events-none absolute left-10 bottom-28 h-3 w-3 rounded-full bg-[var(--page-accent)] shadow-[0_0_24px_rgba(200,169,107,0.9)]" />
								<div className="pointer-events-none absolute right-16 bottom-36 h-2 w-2 rounded-full bg-white/85 shadow-[0_0_18px_rgba(255,255,255,0.45)]" />

								<div className="absolute inset-x-5 bottom-5 z-20 grid gap-3 md:grid-cols-[1.15fr_0.85fr]">
									<div className="rounded-[1.5rem] border border-white/12 bg-[#14110f]/72 p-4 text-white shadow-[0_18px_44px_rgba(0,0,0,0.28)] backdrop-blur-xl">
										<p className="text-[11px] uppercase tracking-[0.28em] text-white/60">{copy.projectLabel}</p>
										<p className="mt-2 font-display text-2xl font-bold">{copy.projectTitle}</p>
										<p className="mt-2 text-sm leading-6 text-white/74">{copy.projectText}</p>
									</div>
									<div className="rounded-[1.5rem] border border-[var(--page-accent)]/28 bg-[var(--page-accent)]/12 p-4 text-white shadow-[0_18px_44px_rgba(0,0,0,0.22)] backdrop-blur-xl">
										<p className="text-[11px] uppercase tracking-[0.28em] text-[var(--page-accent)]">{copy.responsivenessLabel}</p>
										<p className="mt-2 font-display text-2xl font-bold text-white">{copy.responsivenessValue}</p>
										<p className="mt-2 text-sm leading-6 text-white/72">{copy.status100Label}</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</motion.div>
			</div>
		</motion.div>
	)
}

function LanguageSwitcher({ language, onChange, labels, compact = false }) {
	const baseClass = compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'

	return (
		<div className="inline-flex items-center gap-1 rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] p-1 shadow-sm backdrop-blur">
			{[
				{ code: 'fr', label: 'FR', title: labels.fr },
				{ code: 'ar', label: 'AR', title: labels.ar },
			].map((option) => {
				const active = option.code === language

				return (
					<button
						key={option.code}
						type="button"
						onClick={() => onChange(option.code)}
						className={`rounded-full font-semibold transition ${baseClass} ${active ? 'bg-[var(--page-accent)] text-[#0f0f0f] shadow-[0_10px_25px_rgba(200,169,107,0.3)]' : 'text-[var(--page-muted)] hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-text)]'}`}
						aria-label={option.title}
						aria-pressed={active}
					>
						{option.label}
					</button>
				)
			})}
		</div>
	)
}

function App() {
	const [scrolled, setScrolled] = useState(false)
	const [language, setLanguage] = useState(() => {
		if (typeof window === 'undefined') {
			return 'fr'
		}

		return window.localStorage.getItem('jd-language') || 'fr'
	})
	const [darkMode, setDarkMode] = useState(() => {
		if (typeof window === 'undefined') {
			return false
		}

		return window.localStorage.getItem('jd-theme') === 'dark'
	})
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const [formData, setFormData] = useState({ name: '', phone: '', message: '' })

	const current = content[language]
	const isRTL = language === 'ar'
	const headerRow = isRTL ? 'flex-row-reverse' : ''
	const actionRow = isRTL ? 'sm:flex-row-reverse' : 'sm:flex-row'
	const gallerySideClass = isRTL ? 'lg:grid-cols-[0.9fr_1.1fr]' : 'lg:grid-cols-[1.1fr_0.9fr]'
	const aboutClass = isRTL ? 'lg:grid-cols-[1.05fr_0.95fr]' : 'lg:grid-cols-[0.95fr_1.05fr]'
	const contactClass = isRTL ? 'lg:grid-cols-[0.95fr_1.05fr]' : 'lg:grid-cols-[1.05fr_0.95fr]'
	const floatingButtonSide = isRTL ? 'left-5' : 'right-5'

	useEffect(() => {
		document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
		window.localStorage.setItem('jd-theme', darkMode ? 'dark' : 'light')
	}, [darkMode])

	useEffect(() => {
		document.documentElement.dataset.language = language
		document.documentElement.lang = language
		document.documentElement.dir = current.dir
		window.localStorage.setItem('jd-language', language)
	}, [current.dir, language])

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 24)
		}

		handleScroll()
		window.addEventListener('scroll', handleScroll, { passive: true })

		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	useEffect(() => {
		document.title = current.seoTitle
	}, [current.seoTitle])

	useEffect(() => {
		setMobileMenuOpen(false)
	}, [language])

	const baseBackground = darkMode ? 'bg-[#0f0f0f] text-[#f5f1e8]' : 'bg-[var(--page-bg)] text-[var(--page-text)]'
	const panel = darkMode ? 'bg-white/[0.05] border-white/10 text-[#f5f1e8]' : 'bg-[var(--page-surface)] border-[var(--page-border)] text-[var(--page-text)]'
	const mutedPanel = darkMode ? 'bg-white/[0.03] border-white/10' : 'bg-white/60 border-[var(--page-border)]'
	const buttonPrimary = 'bg-[var(--page-accent)] text-[#0f0f0f] shadow-[0_14px_40px_rgba(200,169,107,0.32)] hover:translate-y-[-1px]'
	const buttonSecondary = darkMode ? 'border-white/15 bg-white/5 text-[#f5f1e8] hover:bg-white/10' : 'border-[var(--page-border)] bg-white/50 text-[var(--page-text)] hover:bg-white/80'
	const themeLabel = darkMode ? current.themeLight : current.themeDark

	const handleContactSubmit = (event) => {
		event.preventDefault()

		const message = current.whatsappMessage
			.replace('{name}', formData.name)
			.replace('{phone}', formData.phone)
			.replace('{message}', formData.message)
		const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

		window.open(url, '_blank', 'noopener,noreferrer')
	}

	const setLanguageAndClose = (nextLanguage) => {
		setLanguage(nextLanguage)
		setMobileMenuOpen(false)
	}

	return (
		<div className={`min-h-screen overflow-hidden transition-colors duration-500 ${baseBackground}`}>
			<div className="pointer-events-none fixed inset-0 -z-10 luxury-grid opacity-100" />

			<header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 lg:px-8">
				<div className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border px-4 py-3 transition-all duration-300 ${headerRow} ${scrolled ? 'soft-panel' : 'border-transparent bg-transparent backdrop-blur-0'}`}>
					<a href="#home" className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
						<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--page-accent)] text-sm font-black tracking-[0.32em] text-[#0f0f0f]">JD</div>
						<div>
							<p className="font-display text-lg font-bold leading-none text-[var(--page-text)]">{current.brand}</p>
							<p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-[var(--page-muted)]">{current.brandTagline}</p>
						</div>
					</a>

					<nav className="hidden items-center gap-8 lg:flex">
						{current.nav.map((item, index) => (
							<a key={item} href={`#${current.navAnchors[index]}`} className="text-sm font-medium text-[var(--page-muted)] transition hover:text-[var(--page-text)]">
								{item}
							</a>
						))}
					</nav>

					<div className="hidden items-center gap-3 lg:flex">
						<LanguageSwitcher language={language} onChange={setLanguageAndClose} labels={{ fr: current.languageSwitcherInactive, ar: current.languageSwitcherActive }} />
						<button type="button" onClick={() => setDarkMode((value) => !value)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${buttonSecondary}`} aria-label={themeLabel}>
							{darkMode ? <FiSun /> : <FiMoon />}
							{themeLabel}
						</button>
						<a href="#contact" className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${buttonPrimary}`}>
							{current.headerCta} <FiArrowRight />
						</a>
					</div>

					<div className="flex items-center gap-2 lg:hidden">
						<LanguageSwitcher language={language} onChange={setLanguageAndClose} labels={{ fr: current.languageSwitcherInactive, ar: current.languageSwitcherActive }} compact />
						<button type="button" onClick={() => setDarkMode((value) => !value)} className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition ${buttonSecondary}`} aria-label={themeLabel}>
							{darkMode ? <FiSun /> : <FiMoon />}
						</button>
						<button type="button" onClick={() => setMobileMenuOpen((value) => !value)} className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition ${buttonSecondary}`} aria-label={mobileMenuOpen ? current.menuCloseLabel : current.menuOpenLabel}>
							{mobileMenuOpen ? <FiX /> : <FiMenu />}
						</button>
					</div>
				</div>

				{mobileMenuOpen ? (
					<div className="mx-auto mt-3 max-w-7xl rounded-[1.75rem] border border-[var(--page-border)] bg-[var(--page-surface)] p-4 shadow-2xl backdrop-blur-xl lg:hidden">
						<div className="flex flex-col gap-2">
							{current.nav.map((item, index) => (
								<a key={item} href={`#${current.navAnchors[index]}`} onClick={() => setMobileMenuOpen(false)} className={`rounded-2xl px-4 py-3 text-sm font-medium text-[var(--page-text)] transition hover:bg-[var(--page-accent-soft)] ${isRTL ? 'text-right' : 'text-left'}`}>
									{item}
								</a>
							))}
						</div>
					</div>
				) : null}
			</header>

			<motion.main key={language} id="home" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: 'easeOut' }} className={`relative pt-28 sm:pt-32 lg:pt-36 ${isRTL ? 'text-right' : ''}`}>
				<section className="relative isolate px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
					<div className={`mx-auto grid max-w-7xl items-center gap-12 lg:gap-16 ${isRTL ? 'lg:grid-cols-[0.95fr_1.05fr]' : 'lg:grid-cols-[1.05fr_0.95fr]'}`}>
						<motion.div variants={stagger} initial="hidden" animate="visible" className="relative z-10 space-y-8">
							<motion.div variants={fadeUp} className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.32em] text-[var(--page-muted)]">
								{current.hero.facts.map((fact) => (
									<span key={fact} className="rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] px-4 py-2">
										{fact}
									</span>
								))}
							</motion.div>

							<motion.div variants={fadeUp} className="space-y-6">
								<span className="inline-flex items-center gap-2 rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--page-muted)]">{current.hero.badge}</span>
								<h1 className="max-w-4xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{current.hero.title}</h1>
								<p className="max-w-2xl text-lg leading-8 text-[var(--page-muted)] sm:text-xl">{current.hero.subtitle}</p>
							</motion.div>

							<motion.div variants={fadeUp} className={`flex flex-col gap-4 ${actionRow}`}>
								<a href="#contact" className={`inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-semibold transition ${buttonPrimary}`}>
									{current.hero.primaryCta} <FiArrowRight />
								</a>
								<a href="#gallery" className={`inline-flex items-center justify-center gap-3 rounded-full border px-7 py-4 text-sm font-semibold transition ${buttonSecondary}`}>
									{current.hero.secondaryCta} <FiGrid />
								</a>
							</motion.div>

							<motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-3">
								{current.hero.stats.map((stat) => (
									<div key={stat.label} className={`rounded-[1.6rem] border p-5 ${panel}`}>
										<p className="font-display text-3xl font-bold">{stat.value}</p>
										<p className="mt-2 text-sm text-[var(--page-muted)]">{stat.label}</p>
									</div>
								))}
							</motion.div>
						</motion.div>

						<ArtisanShowcase copy={current.hero} />
					</div>
				</section>

				<section id="services" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
					<div className="mx-auto max-w-7xl space-y-12">
						<SectionHeading eyebrow={current.services.eyebrow} title={current.services.title} description={current.services.description} isRTL={isRTL} />

						<motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
							{current.services.items.map((service, index) => {
								const Icon = serviceCards[index].icon

								return (
									<motion.article key={service.title} variants={fadeUp} className={`group rounded-[1.8rem] border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,15,15,0.12)] ${panel}`}>
										<div className="flex items-start justify-between gap-4">
											<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--page-accent-soft)] text-2xl text-[var(--page-accent)] transition group-hover:scale-105">
												<Icon />
											</div>
											<div className="h-px flex-1 self-center bg-[var(--page-border)]" />
										</div>
										<h3 className={`mt-8 font-display text-2xl font-bold ${isRTL ? 'text-right' : ''}`}>{service.title}</h3>
										<p className={`mt-4 text-sm leading-7 text-[var(--page-muted)] ${isRTL ? 'text-right' : ''}`}>{service.text}</p>
										<div className={`mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--page-accent)] ${isRTL ? 'flex-row-reverse' : ''}`}>
											<span>{current.services.glowTag}</span>
											<FiArrowRight />
										</div>
									</motion.article>
								)
							})}
						</motion.div>
					</div>
				</section>

				<section id="decoration" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
					<div className="mx-auto max-w-7xl space-y-12">
						<SectionHeading eyebrow={current.decoration.eyebrow} title={current.decoration.title} description={current.decoration.description} isRTL={isRTL} />

						<motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
							{current.decoration.items.map((item, index) => (
								<motion.article key={item.title} variants={fadeUp} className={`group overflow-hidden rounded-[1.8rem] border ${panel}`}>
									<div className="relative h-72 overflow-hidden">
										<img src={decorationCards[index].image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
										<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
										<div className={`absolute bottom-4 ${isRTL ? 'right-4 text-right' : 'left-4 right-4'}`}>
											<p className="text-xs uppercase tracking-[0.28em] text-white/70">{current.decoration.badge}</p>
											<h3 className="mt-2 font-display text-3xl font-bold text-white">{item.title}</h3>
										</div>
									</div>
									<div className="p-6">
										<p className={`text-sm leading-7 text-[var(--page-muted)] ${isRTL ? 'text-right' : ''}`}>{item.description}</p>
									</div>
								</motion.article>
							))}
						</motion.div>
					</div>
				</section>

				<section id="gallery" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
					<div className="mx-auto max-w-7xl space-y-12">
						<SectionHeading eyebrow={current.gallery.eyebrow} title={current.gallery.title} description={current.gallery.description} isRTL={isRTL} />

						<div className={`grid gap-6 lg:items-start ${gallerySideClass}`}>
							<motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }} className="space-y-4">
								{beforeAfterProjects.map((project, index) => (
									<BeforeAfterSlider key={current.gallery.beforeAfter[index].title} title={current.gallery.beforeAfter[index].title} description={current.gallery.beforeAfter[index].description} before={project.before} after={project.after} copy={current.gallery} isRTL={isRTL} />
								))}
							</motion.div>

							<motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.1 }} className={`rounded-[2rem] border p-6 ${panel}`}>
								<div className="flex items-center justify-between gap-4">
									<div className={isRTL ? 'text-right' : ''}>
										<p className="text-xs uppercase tracking-[0.28em] text-[var(--page-muted)]">{current.gallery.sideEyebrow}</p>
										<h3 className="mt-2 font-display text-3xl font-bold">{current.gallery.sideTitle}</h3>
									</div>
									<div className="rounded-full bg-[var(--page-accent-soft)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--page-accent)]">{current.gallery.sideBadge}</div>
								</div>

								<div className="mt-6 columns-1 gap-4 space-y-4 sm:columns-2">
									{current.gallery.projects.map((project, index) => (
										<article key={project.title} className="group relative overflow-hidden rounded-[1.5rem] break-inside-avoid">
											<img src={galleryCards[index].image} alt={project.title} className="h-72 w-full object-cover transition duration-700 group-hover:scale-110" />
											<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
											<div className={`absolute inset-x-0 bottom-0 p-4 text-white ${isRTL ? 'text-right' : ''}`}>
												<p className="text-xs uppercase tracking-[0.24em] text-white/70">{project.category}</p>
												<h4 className="mt-2 text-xl font-semibold">{project.title}</h4>
											</div>
										</article>
									))}
								</div>
							</motion.div>
						</div>
					</div>
				</section>

				<section id="about" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
					<div className={`mx-auto grid max-w-7xl gap-8 ${aboutClass} lg:items-center`}>
						<motion.div initial={{ opacity: 0, x: isRTL ? 24 : -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }} className={`rounded-[2rem] border p-8 ${panel}`}>
							<SectionHeading eyebrow={current.about.eyebrow} title={current.about.title} description={current.about.description} isRTL={isRTL} />

							<div className="mt-8 grid gap-4 sm:grid-cols-2">
								{current.about.points.map((item) => (
									<div key={item} className={`rounded-[1.5rem] border p-4 ${mutedPanel}`}>
										<div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
											<FiCheckCircle className="mt-0.5 text-[var(--page-accent)]" />
											<p className="text-sm leading-7 text-[var(--page-muted)]">{item}</p>
										</div>
									</div>
								))}
							</div>
						</motion.div>

						<motion.div initial={{ opacity: 0, x: isRTL ? -24 : 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.1 }} className="grid gap-5 sm:grid-cols-2">
							{current.about.stats.map((stat, index) => {
								const Icon = current.about.stats[index].icon

								return (
									<div key={stat.label} className={`rounded-[1.8rem] border p-6 ${panel}`}>
										<div className="flex items-center justify-between gap-4">
											<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--page-accent-soft)] text-2xl text-[var(--page-accent)]">
												<Icon />
											</div>
											<p className="font-display text-4xl font-bold text-[var(--page-text)]">{stat.value}</p>
										</div>
										<p className="mt-6 text-sm leading-7 text-[var(--page-muted)]">{stat.label}</p>
									</div>
								)
							})}
						</motion.div>
					</div>
				</section>

				<section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
					<div className="mx-auto max-w-7xl space-y-12">
						<SectionHeading eyebrow={current.process.eyebrow} title={current.process.title} description={current.process.description} isRTL={isRTL} />

						<motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="grid gap-4 lg:grid-cols-5">
							{current.process.steps.map((step, index) => (
								<motion.div key={step} variants={fadeUp} className="relative rounded-[1.8rem] border p-6 soft-panel">
									<div className="flex items-center justify-between">
										<span className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--page-muted)]">0{index + 1}</span>
										<div className="h-3 w-3 rounded-full bg-[var(--page-accent)] shadow-[0_0_0_8px_var(--page-accent-soft)]" />
									</div>
									<div className="mt-8 h-px w-full bg-[var(--page-border)]" />
									<h3 className={`mt-6 font-display text-2xl font-bold ${isRTL ? 'text-right' : ''}`}>{step}</h3>
								</motion.div>
							))}
						</motion.div>
					</div>
				</section>

				<section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
					<div className="mx-auto max-w-7xl space-y-12">
						<SectionHeading eyebrow={current.testimonials.eyebrow} title={current.testimonials.title} description={current.testimonials.description} isRTL={isRTL} />

						<motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
							{current.testimonials.items.map((testimonial) => (
								<motion.article key={testimonial.name} variants={fadeUp} className={`rounded-[1.8rem] border p-6 ${panel}`}>
									<FaQuoteLeft className="text-2xl text-[var(--page-accent)]" />
									<div className="mt-5 flex items-center gap-1 text-[var(--page-accent)]">
										{Array.from({ length: 5 }).map((_, index) => (
											<FaStar key={index} />
										))}
									</div>
									<p className="mt-5 text-sm leading-7 text-[var(--page-muted)]">{testimonial.quote}</p>
									<div className="mt-8 border-t border-[var(--page-border)] pt-5">
										<p className="font-semibold text-[var(--page-text)]">{testimonial.name}</p>
										<p className="mt-1 text-xs uppercase tracking-[0.24em] text-[var(--page-muted)]">{testimonial.role}</p>
									</div>
								</motion.article>
							))}
						</motion.div>
					</div>
				</section>

				<section id="contact" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
					<div className={`mx-auto grid max-w-7xl gap-8 ${contactClass}`}>
						<motion.div initial={{ opacity: 0, x: isRTL ? 24 : -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }} className={`rounded-[2rem] border p-8 ${panel}`}>
							<SectionHeading eyebrow={current.contact.eyebrow} title={current.contact.title} description={current.contact.description} isRTL={isRTL} />

							<form className="mt-8 space-y-4" onSubmit={handleContactSubmit}>
								<div className="grid gap-4 sm:grid-cols-2">
									<label className="space-y-2">
										<span className="text-sm font-medium text-[var(--page-muted)]">{current.contact.form.name}</span>
										<input type="text" required value={formData.name} onChange={(event) => setFormData((currentForm) => ({ ...currentForm, name: event.target.value }))} className="w-full rounded-2xl border border-[var(--page-border)] bg-[var(--page-surface-strong)] px-4 py-3 text-[var(--page-text)] outline-none transition placeholder:text-[var(--page-muted)] focus:border-[var(--page-accent)]" placeholder={current.contact.form.namePlaceholder} />
									</label>
									<label className="space-y-2">
										<span className="text-sm font-medium text-[var(--page-muted)]">{current.contact.form.phone}</span>
										<input type="tel" required value={formData.phone} onChange={(event) => setFormData((currentForm) => ({ ...currentForm, phone: event.target.value }))} className="w-full rounded-2xl border border-[var(--page-border)] bg-[var(--page-surface-strong)] px-4 py-3 text-[var(--page-text)] outline-none transition placeholder:text-[var(--page-muted)] focus:border-[var(--page-accent)]" placeholder={current.contact.form.phonePlaceholder} />
									</label>
								</div>

								<label className="block space-y-2">
									<span className="text-sm font-medium text-[var(--page-muted)]">{current.contact.form.message}</span>
									<textarea required rows="6" value={formData.message} onChange={(event) => setFormData((currentForm) => ({ ...currentForm, message: event.target.value }))} className="w-full rounded-3xl border border-[var(--page-border)] bg-[var(--page-surface-strong)] px-4 py-3 text-[var(--page-text)] outline-none transition placeholder:text-[var(--page-muted)] focus:border-[var(--page-accent)]" placeholder={current.contact.form.messagePlaceholder} />
								</label>

								<div className={`flex flex-col gap-3 ${actionRow}`}>
									<button type="submit" className={`inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-semibold transition ${buttonPrimary}`}>
										{current.contact.form.submit} <FaWhatsapp />
									</button>
									<a href={`https://wa.me/${WHATSAPP_NUMBER}`} className={`inline-flex items-center justify-center gap-3 rounded-full border px-7 py-4 text-sm font-semibold transition ${buttonSecondary}`}>
										{current.contact.form.direct} <FaWhatsapp />
									</a>
								</div>
							</form>
						</motion.div>

						<motion.div initial={{ opacity: 0, x: isRTL ? -24 : 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.1 }} className="space-y-5">
							<div className={`rounded-[2rem] border p-8 ${panel}`}>
								<p className="text-xs uppercase tracking-[0.28em] text-[var(--page-muted)]">{current.contact.info.eyebrow}</p>
								<h3 className="mt-3 font-display text-3xl font-bold">{current.contact.info.title}</h3>
								<p className="mt-4 text-sm leading-7 text-[var(--page-muted)]">{current.contact.info.description}</p>

								<div className="mt-8 space-y-4">
									<a href="tel:+212600000000" className={`flex items-center gap-4 rounded-[1.4rem] border p-4 transition ${mutedPanel} ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
										<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><FiPhone /></div>
										<div>
											<p className="text-xs uppercase tracking-[0.24em] text-[var(--page-muted)]">{current.contact.info.phoneLabel}</p>
											<p className="mt-1 font-semibold text-[var(--page-text)]">{current.contact.info.phoneValue}</p>
										</div>
									</a>

									<div className={`flex items-center gap-4 rounded-[1.4rem] border p-4 ${mutedPanel} ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
										<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><FiMapPin /></div>
										<div>
											<p className="text-xs uppercase tracking-[0.24em] text-[var(--page-muted)]">{current.contact.info.locationLabel}</p>
											<p className="mt-1 font-semibold text-[var(--page-text)]">{current.contact.info.locationValue}</p>
										</div>
									</div>

									<div className={`flex items-center gap-4 rounded-[1.4rem] border p-4 ${mutedPanel} ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
										<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><FiMail /></div>
										<div>
											<p className="text-xs uppercase tracking-[0.24em] text-[var(--page-muted)]">{current.contact.info.responseLabel}</p>
											<p className="mt-1 font-semibold text-[var(--page-text)]">{current.contact.info.responseValue}</p>
										</div>
									</div>
								</div>
							</div>

							<div className={`rounded-[2rem] border p-8 ${panel}`}>
								<p className="text-xs uppercase tracking-[0.28em] text-[var(--page-muted)]">{current.contact.message.eyebrow}</p>
								<p className="mt-3 font-display text-3xl font-bold leading-tight">{current.contact.message.title}</p>
								<p className="mt-4 text-sm leading-7 text-[var(--page-muted)]">{current.contact.message.description}</p>
							</div>
						</motion.div>
					</div>
				</section>
			</motion.main>

			<footer className="px-4 pb-10 pt-8 sm:px-6 lg:px-8">
				<div className="mx-auto max-w-7xl rounded-[2rem] border border-[var(--page-border)] bg-[var(--page-surface)] px-6 py-8 backdrop-blur-xl">
					<div className={`flex flex-col gap-6 lg:items-center lg:justify-between ${isRTL ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
						<div className={isRTL ? 'text-right' : ''}>
							<p className="font-display text-3xl font-bold">{current.brand}</p>
							<p className="mt-2 text-sm text-[var(--page-muted)]">{current.footer.description}</p>
						</div>

						<div className="flex flex-wrap items-center gap-4 text-sm text-[var(--page-muted)]">
							<a href="tel:+212600000000" className="transition hover:text-[var(--page-text)]">+212 6 00 00 00 00</a>
							<span className="hidden h-4 w-px bg-[var(--page-border)] sm:block" />
							<a href="https://wa.me/212600000000" className="transition hover:text-[var(--page-text)]">WhatsApp</a>
							<span className="hidden h-4 w-px bg-[var(--page-border)] sm:block" />
							<a href="mailto:contact@jilali-decoration.ma" className="transition hover:text-[var(--page-text)]">contact@jilali-decoration.ma</a>
						</div>

						<div className="flex items-center gap-3 text-[var(--page-muted)]">
							<a href="#" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--page-border)] transition hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-text)]"><FaInstagram /></a>
							<a href="#" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--page-border)] transition hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-text)]"><FaFacebookF /></a>
							<a href="#" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--page-border)] transition hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-text)]"><FaWhatsapp /></a>
						</div>
					</div>

					<div className="mt-6 border-t border-[var(--page-border)] pt-5 text-sm text-[var(--page-muted)]">{current.footer.copyright}</div>
				</div>
			</footer>

			<motion.a href={`https://wa.me/${WHATSAPP_NUMBER}`} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} className={`fixed bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-2xl text-white shadow-[0_24px_70px_rgba(37,211,102,0.35)] ${floatingButtonSide}`} aria-label="Contacter sur WhatsApp">
				<FaWhatsapp />
			</motion.a>
		</div>
	)
}

export default App

