<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Scaftech Engineering Services Academy</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            background: #0a0a0a;
            color: #ffffff;
            overflow-x: hidden;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* Header */
        header {
            position: fixed;
            top: 0;
            width: 100%;
            background: rgba(10, 10, 10, 0.95);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid rgba(34, 197, 94, 0.2);
            z-index: 1000;
            transition: all 0.3s ease;
        }

        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 0;
        }

        .logo {
            font-size: 1.8rem;
            font-weight: bold;
            background: linear-gradient(135deg, #22c55e, #10b981);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .nav-links {
            display: flex;
            list-style: none;
            gap: 2rem;
        }

        .nav-links a {
            color: #ffffff;
            text-decoration: none;
            transition: all 0.3s ease;
            position: relative;
        }

        .nav-links a:hover {
            color: #22c55e;
            transform: translateY(-2px);
        }

        .nav-links a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background: linear-gradient(90deg, #22c55e, #10b981);
            transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
            width: 100%;
        }

        /* Hero Section */
        .hero {
            min-height: 100vh;
            position: relative;
            background: linear-gradient(135deg, #0a0a0a 0%, #1a2e1a 50%, #16213e 100%);
            overflow: hidden;
        }

        .hero-slider {
            position: relative;
            min-height: 100vh;
            display: flex;
            align-items: center;
        }

        .slide {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            display: flex;
            align-items: center;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.8s ease-in-out;
        }

        .slide.active {
            opacity: 1;
            transform: translateX(0);
        }

        .slide.prev {
            transform: translateX(-100%);
        }

        .slide-content {
            position: relative;
            z-index: 2;
            text-align: center;
            max-width: 800px;
            margin: 0 auto;
            padding: 0 20px;
        }

        .slide h1 {
            font-size: clamp(2.5rem, 5vw, 4rem);
            font-weight: 700;
            margin-bottom: 1.5rem;
            background: linear-gradient(135deg, #ffffff, #22c55e, #10b981);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: textGlow 3s ease-in-out infinite alternate;
        }

        @keyframes textGlow {
            from { filter: drop-shadow(0 0 10px rgba(34, 197, 94, 0.3)); }
            to { filter: drop-shadow(0 0 20px rgba(16, 185, 129, 0.5)); }
        }

        .slide p {
            font-size: 1.3rem;
            color: #cccccc;
            margin-bottom: 2.5rem;
            line-height: 1.8;
        }

        .slider-nav {
            position: absolute;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 15px;
            z-index: 10;
        }

        .slider-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .slider-dot.active {
            background: #22c55e;
            transform: scale(1.2);
        }

        .slider-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(34, 197, 94, 0.2);
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            z-index: 10;
        }

        .slider-arrow:hover {
            background: rgba(34, 197, 94, 0.4);
            transform: translateY(-50%) scale(1.1);
        }

        .slider-arrow.prev {
            left: 20px;
        }

        .slider-arrow.next {
            right: 20px;
        }

        .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="%2322c55e" stroke-width="0.5" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
            animation: gridMove 20s linear infinite;
        }

        @keyframes gridMove {
            0% { transform: translate(0, 0); }
            100% { transform: translate(10px, 10px); }
        }

        .hero-content {
            position: relative;
            z-index: 2;
            text-align: center;
            max-width: 800px;
            margin: 0 auto;
        }

        .hero h1 {
            font-size: clamp(2.5rem, 5vw, 4rem);
            font-weight: 700;
            margin-bottom: 1.5rem;
            background: linear-gradient(135deg, #ffffff, #22c55e, #10b981);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: textGlow 3s ease-in-out infinite alternate;
        }

        @keyframes textGlow {
            from { filter: drop-shadow(0 0 10px rgba(0, 123, 255, 0.3)); }
            to { filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.5)); }
        }

        .hero p {
            font-size: 1.3rem;
            color: #cccccc;
            margin-bottom: 2.5rem;
            line-height: 1.8;
        }

        .cta-buttons {
            display: flex;
            gap: 1.5rem;
            justify-content: center;
            flex-wrap: wrap;
        }

        .btn {
            padding: 1rem 2.5rem;
            border: none;
            border-radius: 50px;
            font-size: 1.1rem;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .btn-primary {
            background: linear-gradient(135deg, #22c55e, #10b981);
            color: white;
            box-shadow: 0 10px 30px rgba(34, 197, 94, 0.3);
        }

        .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(34, 197, 94, 0.5);
        }

        .btn-secondary {
            background: transparent;
            color: #22c55e;
            border: 2px solid #22c55e;
        }

        .btn-secondary:hover {
            background: #22c55e;
            color: white;
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(34, 197, 94, 0.3);
        }

        /* Features Section */
        .features {
            padding: 6rem 0;
            background: linear-gradient(180deg, #0a0a0a, #1a1a2e);
        }

        .section-title {
            text-align: center;
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 3rem;
            background: linear-gradient(135deg, #ffffff, #22c55e);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2.5rem;
            margin-top: 4rem;
        }

        .feature-card {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(34, 197, 94, 0.2);
            border-radius: 20px;
            padding: 2.5rem;
            text-align: center;
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
        }

        .feature-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.1), transparent);
            transition: left 0.6s ease;
        }

        .feature-card:hover::before {
            left: 100%;
        }

        .feature-card:hover {
            transform: translateY(-10px);
            border-color: rgba(16, 185, 129, 0.5);
            box-shadow: 0 20px 40px rgba(34, 197, 94, 0.2);
        }

        .feature-icon {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, #22c55e, #10b981);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
            font-size: 2rem;
            transition: all 0.4s ease;
        }

        .feature-card:hover .feature-icon {
            transform: scale(1.1) rotate(5deg);
        }

        .feature-card h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
            color: #ffffff;
        }

        .feature-card p {
            color: #cccccc;
            line-height: 1.6;
        }

        /* Stats Section */
        .stats {
            padding: 4rem 0;
            background: rgba(34, 197, 94, 0.05);
            border-top: 1px solid rgba(34, 197, 94, 0.2);
            border-bottom: 1px solid rgba(34, 197, 94, 0.2);
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 3rem;
            text-align: center;
        }

        .stat-item h3 {
            font-size: 3rem;
            font-weight: 700;
            background: linear-gradient(135deg, #22c55e, #10b981);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 0.5rem;
        }

        .stat-item p {
            color: #cccccc;
            font-size: 1.1rem;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        /* CTA Section */
        .cta-section {
            padding: 6rem 0;
            background: linear-gradient(135deg, #1a1a2e, #16213e);
            text-align: center;
        }

        .cta-section h2 {
            font-size: 2.5rem;
            margin-bottom: 1.5rem;
            background: linear-gradient(135deg, #ffffff, #22c55e);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .cta-section p {
            font-size: 1.2rem;
            color: #cccccc;
            margin-bottom: 2.5rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }

        /* Mobile Navigation */
        .mobile-menu {
            display: none;
            flex-direction: column;
            cursor: pointer;
            z-index: 1001;
        }

        .mobile-menu span {
            width: 25px;
            height: 3px;
            background: #ffffff;
            margin: 3px 0;
            transition: 0.3s;
            border-radius: 3px;
        }

        .mobile-menu.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }

        .mobile-menu.active span:nth-child(2) {
            opacity: 0;
        }

        .mobile-menu.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }

        .mobile-nav-menu {
            position: fixed;
            top: 0;
            right: -100%;
            width: 100%;
            height: 100vh;
            background: rgba(10, 10, 10, 0.98);
            backdrop-filter: blur(20px);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: right 0.3s ease;
            z-index: 1000;
        }

        .mobile-nav-menu.active {
            right: 0;
        }

        .mobile-nav-menu a {
            color: #ffffff;
            text-decoration: none;
            font-size: 1.5rem;
            margin: 1rem 0;
            padding: 1rem 2rem;
            border-radius: 10px;
            transition: all 0.3s ease;
        }

        .mobile-nav-menu a:hover {
            color: #22c55e;
            background: rgba(34, 197, 94, 0.1);
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
            .container {
                padding: 0 15px;
            }
            
            .features-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 2rem;
            }
        }

        @media (max-width: 992px) {
            .nav-links {
                display: none;
            }
            
            .mobile-menu {
                display: flex;
            }
            
            .slide h1 {
                font-size: clamp(2rem, 4vw, 3rem);
            }
            
            .slide p {
                font-size: 1.1rem;
                margin-bottom: 2rem;
            }
            
            .features-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 1.5rem;
            }
            
            .feature-card {
                padding: 2rem;
            }
            
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 2rem;
            }
        }

        @media (max-width: 768px) {
            .hero {
                min-height: 100vh;
            }
            
            .slide {
                height: 100vh;
                padding: 0 10px;
            }
            
            .slide-content {
                padding: 0 15px;
                max-width: 90%;
            }
            
            .slide h1 {
                font-size: clamp(1.8rem, 5vw, 2.5rem);
                margin-bottom: 1rem;
            }
            
            .slide p {
                font-size: 1rem;
                margin-bottom: 1.5rem;
                line-height: 1.6;
            }
            
            .cta-buttons {
                flex-direction: column;
                gap: 1rem;
                align-items: center;
            }
            
            .btn {
                padding: 0.8rem 2rem;
                font-size: 1rem;
                width: 100%;
                max-width: 280px;
                text-align: center;
            }
            
            .slider-arrow {
                width: 40px;
                height: 40px;
                font-size: 1.2rem;
            }
            
            .slider-arrow.prev {
                left: 10px;
            }
            
            .slider-arrow.next {
                right: 10px;
            }
            
            .slider-nav {
                bottom: 20px;
            }
            
            .features {
                padding: 4rem 0;
            }
            
            .section-title {
                font-size: 2rem;
                margin-bottom: 2rem;
            }
            
            .features-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .feature-card {
                padding: 1.5rem;
            }
            
            .feature-icon {
                width: 60px;
                height: 60px;
                font-size: 1.5rem;
                margin-bottom: 1rem;
            }
            
            .feature-card h3 {
                font-size: 1.3rem;
                margin-bottom: 0.8rem;
            }
            
            .stats {
                padding: 3rem 0;
            }
            
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 1.5rem;
            }
            
            .stat-item h3 {
                font-size: 2rem;
            }
            
            .stat-item p {
                font-size: 0.9rem;
            }
            
            .cta-section {
                padding: 4rem 0;
            }
            
            .cta-section h2 {
                font-size: 2rem;
                margin-bottom: 1rem;
            }
            
            .cta-section p {
                font-size: 1rem;
                margin-bottom: 2rem;
            }
        }

        @media (max-width: 480px) {
            .container {
                padding: 0 10px;
            }
            
            nav {
                padding: 0.8rem 0;
            }
            
            .logo {
                font-size: 1.5rem;
            }
            
            .slide-content {
                max-width: 95%;
                padding: 0 10px;
            }
            
            .slide h1 {
                font-size: clamp(1.5rem, 6vw, 2rem);
                line-height: 1.2;
            }
            
            .slide p {
                font-size: 0.9rem;
                line-height: 1.5;
            }
            
            .btn {
                padding: 0.7rem 1.5rem;
                font-size: 0.9rem;
                max-width: 250px;
            }
            
            .slider-arrow {
                width: 35px;
                height: 35px;
                font-size: 1rem;
            }
            
            .slider-dot {
                width: 10px;
                height: 10px;
            }
            
            .section-title {
                font-size: 1.8rem;
                margin-bottom: 1.5rem;
            }
            
            .feature-card {
                padding: 1.2rem;
            }
            
            .feature-icon {
                width: 50px;
                height: 50px;
                font-size: 1.2rem;
            }
            
            .feature-card h3 {
                font-size: 1.1rem;
            }
            
            .feature-card p {
                font-size: 0.9rem;
            }
            
            .stats-grid {
                grid-template-columns: 1fr;
                gap: 1rem;
                text-align: center;
            }
            
            .stat-item {
                padding: 1rem;
            }
            
            .stat-item h3 {
                font-size: 1.8rem;
            }
            
            .stat-item p {
                font-size: 0.8rem;
            }
            
            .cta-section h2 {
                font-size: 1.8rem;
            }
            
            .cta-section p {
                font-size: 0.9rem;
            }
        }

        /* Touch and hover improvements for mobile */
        @media (hover: none) and (pointer: coarse) {
            .feature-card:hover {
                transform: none;
                border-color: rgba(34, 197, 94, 0.2);
                box-shadow: none;
            }
            
            .btn:hover {
                transform: none;
                box-shadow: 0 10px 30px rgba(34, 197, 94, 0.3);
            }
            
            .slider-arrow:hover {
                transform: translateY(-50%);
                background: rgba(34, 197, 94, 0.4);
            }
        }

        /* Improved touch targets */
        @media (max-width: 768px) {
            .slider-arrow {
                min-height: 44px;
                min-width: 44px;
            }
            
            .slider-dot {
                min-height: 44px;
                min-width: 44px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            }
            
            .slider-dot::before {
                content: '';
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.4);
                transition: all 0.3s ease;
            }
            
            .slider-dot.active::before {
                background: #22c55e;
                transform: scale(1.2);
            }
        }

        /* Scroll animations */
        .fade-in {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }

        .fade-in.visible {
            opacity: 1;
            transform: translateY(0);
        }

        /* Particle background effect */
        .particles {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: 1;
        }

        .particle {
            position: absolute;
            background: rgba(34, 197, 94, 0.1);
            border-radius: 50%;
            animation: float 20s infinite linear;
        }

        @keyframes float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <nav class="container">
            <div class="logo">Scaftech Academy</div>
            <ul class="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#programs">Programs</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <div class="mobile-menu" onclick="toggleMobileMenu()">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </nav>
        
        <!-- Mobile Navigation Menu -->
        <div class="mobile-nav-menu" id="mobileNavMenu">
            <a href="#home" onclick="toggleMobileMenu()">Home</a>
            <a href="#programs" onclick="toggleMobileMenu()">Programs</a>
            <a href="#about" onclick="toggleMobileMenu()">About</a>
            <a href="#contact" onclick="toggleMobileMenu()">Contact</a>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero" id="home">
        <div class="particles"></div>
        <div class="hero-slider">
            <div class="slide active">
                <div class="container">
                    <div class="slide-content">
                        <h1>Master Engineering Excellence</h1>
                        <p>Advance your career with cutting-edge engineering education from industry experts. Join Scaftech Engineering Services Academy and transform your technical expertise into professional success.</p>
                        <div class="cta-buttons">
                            <a href="#programs" class="btn btn-primary">Explore Programs</a>
                            <a href="#contact" class="btn btn-secondary">Get Started</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="slide">
                <div class="container">
                    <div class="slide-content">
                        <h1>Industry-Leading Training</h1>
                        <p>Learn from certified professionals with decades of experience. Our comprehensive curriculum covers the latest industry standards and cutting-edge technologies in scaffolding and structural engineering.</p>
                        <div class="cta-buttons">
                            <a href="#programs" class="btn btn-primary">View Courses</a>
                            <a href="#contact" class="btn btn-secondary">Learn More</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="slide">
                <div class="container">
                    <div class="slide-content">
                        <h1>Your Engineering Future Starts Here</h1>
                        <p>Join over 500 successful graduates who have advanced their careers through our academy. With 98% placement success rate and strong industry partnerships, your future is secure.</p>
                        <div class="cta-buttons">
                            <a href="#programs" class="btn btn-primary">Enroll Today</a>
                            <a href="#contact" class="btn btn-secondary">Contact Us</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <button class="slider-arrow prev" onclick="changeSlide(-1)">‹</button>
        <button class="slider-arrow next" onclick="changeSlide(1)">›</button>
        
        <div class="slider-nav">
            <div class="slider-dot active" onclick="currentSlide(1)"></div>
            <div class="slider-dot" onclick="currentSlide(2)"></div>
            <div class="slider-dot" onclick="currentSlide(3)"></div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="features" id="programs">
        <div class="container">
            <h2 class="section-title fade-in">Why Choose Scaftech Academy?</h2>
            <div class="features-grid">
                <div class="feature-card fade-in">
                    <div class="feature-icon">🏗️</div>
                    <h3>Industry-Leading Curriculum</h3>
                    <p>Comprehensive engineering programs designed by professionals with decades of real-world experience in scaffolding and structural engineering.</p>
                </div>
                <div class="feature-card fade-in">
                    <div class="feature-icon">👨‍🏫</div>
                    <h3>Expert Instructors</h3>
                    <p>Learn from certified engineers and industry veterans who bring practical insights and cutting-edge techniques to every lesson.</p>
                </div>
                <div class="feature-card fade-in">
                    <div class="feature-icon">🎓</div>
                    <h3>Hands-On Training</h3>
                    <p>State-of-the-art facilities and simulation environments provide immersive learning experiences that prepare you for real-world challenges.</p>
                </div>
                <div class="feature-card fade-in">
                    <div class="feature-icon">🚀</div>
                    <h3>Career Advancement</h3>
                    <p>Our comprehensive placement assistance and industry connections ensure you're positioned for success in your engineering career.</p>
                </div>
                <div class="feature-card fade-in">
                    <div class="feature-icon">🔧</div>
                    <h3>Latest Technology</h3>
                    <p>Master modern engineering software, BIM technologies, and advanced design tools used by leading firms worldwide.</p>
                </div>
                <div class="feature-card fade-in">
                    <div class="feature-icon">🌐</div>
                    <h3>Flexible Learning</h3>
                    <p>Choose from in-person, online, or hybrid learning formats that fit your schedule and learning preferences.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="stats">
        <div class="container">
            <div class="stats-grid fade-in">
                <div class="stat-item">
                    <h3>500+</h3>
                    <p>Graduates Placed</p>
                </div>
                <div class="stat-item">
                    <h3>15+</h3>
                    <p>Years Experience</p>
                </div>
                <div class="stat-item">
                    <h3>98%</h3>
                    <p>Success Rate</p>
                </div>
                <div class="stat-item">
                    <h3>50+</h3>
                    <p>Industry Partners</p>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section" id="contact">
        <div class="container">
            <h2 class="fade-in">Ready to Engineer Your Future?</h2>
            <p class="fade-in">Join thousands of successful engineers who started their journey with Scaftech Academy. Take the first step toward mastering your craft and advancing your career.</p>
            <div class="cta-buttons fade-in">
                <a href="#" class="btn btn-primary">Enroll Now</a>
                <a href="#" class="btn btn-secondary">Schedule Consultation</a>
            </div>
        </div>
    </section>

    <script>
        // Mobile menu functionality
        function toggleMobileMenu() {
            const mobileMenu = document.querySelector('.mobile-menu');
            const mobileNavMenu = document.getElementById('mobileNavMenu');
            
            mobileMenu.classList.toggle('active');
            mobileNavMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = mobileNavMenu.classList.contains('active') ? 'hidden' : 'auto';
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const mobileMenu = document.querySelector('.mobile-menu');
            const mobileNavMenu = document.getElementById('mobileNavMenu');
            const isClickInsideNav = mobileMenu.contains(event.target) || mobileNavMenu.contains(event.target);
            
            if (!isClickInsideNav && mobileNavMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });

        // Handle window resize
        window.addEventListener('resize', function() {
            const mobileMenu = document.querySelector('.mobile-menu');
            const mobileNavMenu = document.getElementById('mobileNavMenu');
            
            if (window.innerWidth > 992) {
                mobileMenu.classList.remove('active');
                mobileNavMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // Touch event handling for better mobile interaction
        let touchStartY = 0;
        let touchEndY = 0;

        document.addEventListener('touchstart', function(event) {
            touchStartY = event.changedTouches[0].screenY;
        }, { passive: true });

        document.addEventListener('touchend', function(event) {
            touchEndY = event.changedTouches[0].screenY;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const deltaY = touchStartY - touchEndY;
            
            if (Math.abs(deltaY) > swipeThreshold) {
                if (deltaY > 0) {
                    // Swipe up - could trigger next slide
                    changeSlide(1);
                } else {
                    // Swipe down - could trigger previous slide
                    changeSlide(-1);
                }
            }
        }

        // Optimize animations for mobile devices
        function isMobile() {
            return window.innerWidth <= 768;
        }

        // Reduce motion for users who prefer it
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--animation-duration', '0.1s');
        }

        // Slider functionality
        let currentSlideIndex = 0;
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.slider-dot');
        const totalSlides = slides.length;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove('active', 'prev');
                dots[i].classList.remove('active');
                
                if (i === index) {
                    slide.classList.add('active');
                    dots[i].classList.add('active');
                } else if (i < index) {
                    slide.classList.add('prev');
                }
            });
        }

        function changeSlide(direction) {
            currentSlideIndex += direction;
            
            if (currentSlideIndex >= totalSlides) {
                currentSlideIndex = 0;
            } else if (currentSlideIndex < 0) {
                currentSlideIndex = totalSlides - 1;
            }
            
            showSlide(currentSlideIndex);
        }

        function currentSlide(index) {
            currentSlideIndex = index - 1;
            showSlide(currentSlideIndex);
        }

        // Auto-advance slides (pause on mobile for better UX)
        let slideInterval;
        
        function startSlideInterval() {
            slideInterval = setInterval(() => {
                if (!isMobile() || !document.hidden) {
                    changeSlide(1);
                }
            }, isMobile() ? 7000 : 5000); // Longer interval on mobile
        }
        
        function stopSlideInterval() {
            if (slideInterval) {
                clearInterval(slideInterval);
            }
        }
        
        // Start auto-advance
        startSlideInterval();
        
        // Pause auto-advance when user interacts
        document.querySelectorAll('.slider-arrow, .slider-dot').forEach(element => {
            element.addEventListener('click', () => {
                stopSlideInterval();
                setTimeout(startSlideInterval, 10000); // Resume after 10 seconds
            });
        });
        
        // Pause when page is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopSlideInterval();
            } else {
                startSlideInterval();
            }
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Fade in animation on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Particle system
        function createParticles() {
            const particlesContainer = document.querySelector('.particles');
            const particleCount = 50;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                const size = Math.random() * 4 + 1;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 20 + 's';
                particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
                
                particlesContainer.appendChild(particle);
            }
        }

        // Header scroll effect with mobile optimization
        let lastScrollTop = 0;
        const header = document.querySelector('header');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                header.style.background = 'rgba(10, 10, 10, 0.98)';
            } else {
                header.style.background = 'rgba(10, 10, 10, 0.95)';
            }
            
            // Hide header on scroll down, show on scroll up (mobile only)
            if (isMobile()) {
                if (scrollTop > lastScrollTop && scrollTop > 100) {
                    header.style.transform = 'translateY(-100%)';
                } else {
                    header.style.transform = 'translateY(0)';
                }
            }
            
            lastScrollTop = scrollTop;
        }, { passive: true });

        // Initialize particles when page loads
        window.addEventListener('load', createParticles);

        // Mobile menu toggle (basic implementation)
        document.querySelector('.mobile-menu').addEventListener('click', function() {
            // Add mobile menu functionality here
            console.log('Mobile menu clicked');
        });

        // Counter animation for stats
        function animateCounters() {
            const counters = document.querySelectorAll('.stat-item h3');
            counters.forEach(counter => {
                const target = parseInt(counter.textContent.replace(/\D/g, ''));
                const suffix = counter.textContent.replace(/[0-9]/g, '');
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current) + suffix;
                    }
                }, 50);
            });
        }

        // Trigger counter animation when stats section is visible
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelector('.stats')?.let(stats => statsObserver.observe(stats));
    </script>
</body>
</html>