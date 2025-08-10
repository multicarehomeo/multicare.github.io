<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Premium online image compression tool with advanced optimization algorithms. Reduce image file size while preserving quality for web and mobile.">
    <meta name="keywords" content="image optimizer, photo compressor, reduce image size, webp converter, image optimization tool">
    <title>Imagify Pro | Advanced Image Compression Tool</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        :root {
            --primary: #6366f1;
            --primary-dark: #4f46e5;
            --primary-light: #818cf8;
            --secondary: #10b981;
            --danger: #ef4444;
            --warning: #f59e0b;
            --dark: #1e293b;
            --darker: #0f172a;
            --light: #f8fafc;
            --gray: #94a3b8;
            --gray-dark: #64748b;
            --gray-light: #e2e8f0;
            --radius-lg: 16px;
            --radius-md: 12px;
            --radius-sm: 8px;
            --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
            --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            --shadow-md: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            --shadow-lg: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', sans-serif;
            background-color: #f1f5f9;
            color: var(--dark);
            line-height: 1.6;
            overflow-x: hidden;
        }

        /* Glassmorphism effect */
        .glass {
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow);
            border: 1px solid rgba(255, 255, 255, 0.18);
        }

        /* Layout */
        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 24px;
        }

        /* Header */
        header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            padding: 16px 0;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            box-shadow: var(--shadow-sm);
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .header-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 24px;
            font-weight: 700;
            color: var(--darker);
            text-decoration: none;
        }

        .logo-icon {
            color: var(--primary);
            font-size: 28px;
        }

        .nav-links {
            display: flex;
            gap: 24px;
        }

        .nav-link {
            color: var(--dark);
            text-decoration: none;
            font-weight: 500;
            font-size: 15px;
            transition: var(--transition);
            position: relative;
            padding: 8px 0;
        }

        .nav-link:hover {
            color: var(--primary);
        }

        .nav-link::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--primary);
            transition: var(--transition);
        }

        .nav-link:hover::after {
            width: 100%;
        }

        .header-actions {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px 20px;
            border-radius: var(--radius-md);
            font-weight: 500;
            font-size: 14px;
            cursor: pointer;
            transition: var(--transition);
            border: none;
            outline: none;
            gap: 8px;
        }

        .btn-primary {
            background: var(--primary);
            color: white;
            box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.3), 0 2px 4px -1px rgba(99, 102, 241, 0.1);
        }

        .btn-primary:hover {
            background: var(--primary-dark);
            transform: translateY(-1px);
            box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3), 0 4px 6px -2px rgba(99, 102, 241, 0.1);
        }

        .btn-outline {
            background: transparent;
            color: var(--primary);
            border: 1px solid var(--primary);
        }

        .btn-outline:hover {
            background: rgba(99, 102, 241, 0.05);
        }

        /* Hero Section */
        .hero {
            padding: 160px 0 80px;
            position: relative;
            overflow: hidden;
        }

        .hero::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(255, 255, 255, 0) 70%);
            z-index: -1;
        }

        .hero-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            max-width: 800px;
            margin: 0 auto;
        }

        .hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(16, 185, 129, 0.1);
            color: var(--secondary);
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
            margin-bottom: 16px;
        }

        .hero-badge i {
            font-size: 12px;
        }

        .hero-title {
            font-size: 48px;
            font-weight: 700;
            line-height: 1.2;
            color: var(--darker);
            margin-bottom: 16px;
        }

        .hero-subtitle {
            font-size: 18px;
            color: var(--gray-dark);
            margin-bottom: 32px;
            max-width: 600px;
        }

        /* Main Tool Section */
        .tool-section {
            padding: 0 0 80px;
        }

        .tool-container {
            display: grid;
            grid-template-columns: 1fr 1.5fr;
            gap: 32px;
        }

        /* Upload Card */
        .upload-card {
            padding: 32px;
            position: relative;
            overflow: hidden;
        }

        .upload-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 6px;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
        }

        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
        }

        .card-title {
            font-size: 20px;
            font-weight: 600;
            color: var(--darker);
        }

        .card-actions {
            display: flex;
            gap: 8px;
        }

        .btn-icon {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            padding: 0;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: rgba(0, 0, 0, 0.05);
            color: var(--dark);
        }

        .btn-icon:hover {
            background: rgba(0, 0, 0, 0.1);
            transform: none;
        }

        .upload-area {
            border: 2px dashed var(--gray-light);
            border-radius: var(--radius-md);
            padding: 40px 24px;
            text-align: center;
            cursor: pointer;
            transition: var(--transition);
            margin-bottom: 24px;
            position: relative;
            background: rgba(241, 245, 249, 0.5);
        }

        .upload-area:hover {
            border-color: var(--primary-light);
            background: rgba(99, 102, 241, 0.05);
        }

        .upload-area.active {
            border-color: var(--secondary);
            background: rgba(16, 185, 129, 0.05);
        }

        .upload-icon {
            font-size: 48px;
            color: var(--primary);
            margin-bottom: 16px;
            transition: var(--transition);
        }

        .upload-area:hover .upload-icon {
            transform: translateY(-5px);
        }

        .upload-text {
            font-size: 16px;
            margin-bottom: 8px;
            color: var(--dark);
        }

        .upload-subtext {
            font-size: 14px;
            color: var(--gray-dark);
        }

        #file-input {
            display: none;
        }

        .file-info {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgba(0, 0, 0, 0.03);
            padding: 12px 16px;
            border-radius: var(--radius-md);
            margin-bottom: 24px;
        }

        .file-name {
            display: flex;
            align-items: center;
            gap: 8px;
            font-weight: 500;
            font-size: 14px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            flex: 1;
        }

        .file-name i {
            color: var(--primary);
        }

        .file-size {
            font-size: 13px;
            color: var(--gray-dark);
            margin-left: 8px;
        }

        .file-remove {
            color: var(--danger);
            cursor: pointer;
            margin-left: 12px;
            transition: var(--transition);
        }

        .file-remove:hover {
            transform: scale(1.1);
        }

        /* Settings Panel */
        .settings-panel {
            margin-bottom: 24px;
        }

        .settings-group {
            margin-bottom: 20px;
        }

        .settings-title {
            font-size: 14px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: var(--gray-dark);
            margin-bottom: 12px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .settings-title i {
            font-size: 16px;
        }

        /* Slider Control */
        .slider-control {
            padding: 8px 0;
        }

        .slider-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
        }

        .slider-label {
            font-size: 14px;
            font-weight: 500;
            color: var(--dark);
        }

        .slider-value {
            font-size: 14px;
            font-weight: 600;
            color: var(--primary);
        }

        .slider-container {
            position: relative;
            height: 6px;
            background: var(--gray-light);
            border-radius: 3px;
            margin: 16px 0;
        }

        .slider-track {
            position: absolute;
            height: 100%;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            border-radius: 3px;
            z-index: 1;
        }

        .slider-input {
            position: absolute;
            width: 100%;
            height: 100%;
            -webkit-appearance: none;
            appearance: none;
            background: transparent;
            outline: none;
            z-index: 2;
            margin: 0;
        }

        .slider-input::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 18px;
            height: 18px;
            background: white;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
            border: 2px solid var(--primary);
            transition: var(--transition);
        }

        .slider-input::-webkit-slider-thumb:hover {
            transform: scale(1.1);
        }

        /* Toggle Switch */
        .switch-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 12px;
        }

        .switch-label {
            font-size: 14px;
            color: var(--dark);
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .switch {
            position: relative;
            display: inline-block;
            width: 44px;
            height: 24px;
        }

        .switch input {
            opacity: 0;
            width: 0;
            height: 0;
        }

        .slider {
            position: absolute;
            cursor: pointer;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: var(--gray-light);
            transition: var(--transition);
            border-radius: 24px;
        }

        .slider:before {
            position: absolute;
            content: '';
            height: 18px;
            width: 18px;
            left: 3px;
            bottom: 3px;
            background-color: white;
            transition: var(--transition);
            border-radius: 50%;
        }

        input:checked + .slider {
            background-color: var(--primary);
        }

        input:checked + .slider:before {
            transform: translateX(20px);
        }

        /* Radio Group */
        .radio-group {
            display: flex;
            gap: 12px;
            margin-top: 12px;
        }

        .radio-option {
            position: relative;
            flex: 1;
        }

        .radio-option input {
            position: absolute;
            opacity: 0;
            width: 0;
            height: 0;
        }

        .radio-label {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 12px;
            border-radius: var(--radius-md);
            background: rgba(0, 0, 0, 0.03);
            border: 1px solid var(--gray-light);
            cursor: pointer;
            transition: var(--transition);
            height: 100%;
        }

        .radio-label i {
            font-size: 24px;
            margin-bottom: 8px;
            color: var(--gray-dark);
        }

        .radio-label .format-name {
            font-size: 14px;
            font-weight: 500;
            color: var(--dark);
        }

        .radio-label .format-desc {
            font-size: 12px;
            color: var(--gray-dark);
            margin-top: 4px;
        }

        .radio-option input:checked + .radio-label {
            border-color: var(--primary);
            background: rgba(99, 102, 241, 0.05);
            box-shadow: 0 0 0 1px var(--primary);
        }

        .radio-option input:checked + .radio-label i {
            color: var(--primary);
        }

        /* Action Buttons */
        .action-buttons {
            display: flex;
            gap: 12px;
            margin-top: 24px;
        }

        .btn-compress {
            flex: 1;
            padding: 14px;
            font-size: 16px;
            font-weight: 600;
        }

        /* Preview Panel */
        .preview-card {
            padding: 32px;
            position: relative;
        }

        .preview-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
        }

        .preview-title {
            font-size: 20px;
            font-weight: 600;
            color: var(--darker);
        }

        .preview-tabs {
            display: flex;
            border-bottom: 1px solid var(--gray-light);
            margin-bottom: 24px;
        }

        .preview-tab {
            padding: 8px 16px;
            font-size: 14px;
            font-weight: 500;
            color: var(--gray-dark);
            cursor: pointer;
            position: relative;
            transition: var(--transition);
        }

        .preview-tab:hover {
            color: var(--primary);
        }

        .preview-tab.active {
            color: var(--primary);
        }

        .preview-tab.active::after {
            content: '';
            position: absolute;
            bottom: -1px;
            left: 0;
            width: 100%;
            height: 2px;
            background: var(--primary);
        }

        /* Comparison View */
        .comparison-view {
            display: none;
        }

        .comparison-view.active {
            display: block;
        }

        .image-comparison {
            position: relative;
            border-radius: var(--radius-md);
            overflow: hidden;
            box-shadow: var(--shadow);
            margin-bottom: 24px;
        }

        .comparison-before, .comparison-after {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
        }

        .comparison-before {
            width: 50%;
            z-index: 2;
            border-right: 2px solid white;
        }

        .comparison-before img, .comparison-after img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            background: repeating-conic-gradient(#f1f1f1 0% 25%, #fafafa 0% 50%) 50% / 20px 20px;
        }

        .comparison-handle {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            width: 4px;
            background: white;
            z-index: 3;
            cursor: ew-resize;
            transform: translateX(-50%);
            box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
        }

        .comparison-handle::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 24px;
            height: 24px;
            background: white;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .comparison-handle i {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: var(--primary);
            font-size: 12px;
        }

        .comparison-stats {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            margin-bottom: 24px;
        }

        .stat-card {
            padding: 16px;
            border-radius: var(--radius-md);
            background: rgba(0, 0, 0, 0.03);
        }

        .stat-title {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: var(--gray-dark);
            margin-bottom: 8px;
        }

        .stat-value {
            font-size: 20px;
            font-weight: 600;
            color: var(--darker);
        }

        .stat-diff {
            font-size: 14px;
            color: var(--secondary);
            margin-top: 4px;
        }

        .stat-diff.negative {
            color: var(--danger);
        }

        /* Stats View */
        .stats-view {
            display: none;
        }

        .stats-view.active {
            display: block;
        }

        .stats-chart {
            height: 200px;
            margin-bottom: 24px;
        }

        /* Download Card */
        .download-card {
            padding: 24px;
            border-radius: var(--radius-md);
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: white;
            text-align: center;
        }

        .download-icon {
            font-size: 48px;
            margin-bottom: 16px;
        }

        .download-title {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 8px;
        }

        .download-text {
            font-size: 14px;
            opacity: 0.9;
            margin-bottom: 16px;
        }

        .download-btn {
            width: 100%;
            background: white;
            color: var(--primary);
            font-weight: 600;
        }

        .download-btn:hover {
            background: rgba(255, 255, 255, 0.9);
            color: var(--primary-dark);
        }

        /* Features Section */
        .features-section {
            padding: 80px 0;
            background: linear-gradient(to bottom, #f8fafc 0%, #ffffff 100%);
        }

        .section-header {
            text-align: center;
            margin-bottom: 48px;
        }

        .section-title {
            font-size: 36px;
            font-weight: 700;
            color: var(--darker);
            margin-bottom: 16px;
        }

        .section-subtitle {
            font-size: 18px;
            color: var(--gray-dark);
            max-width: 600px;
            margin: 0 auto;
        }

        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 24px;
        }

        .feature-card {
            padding: 32px;
            border-radius: var(--radius-lg);
            transition: var(--transition);
        }

        .feature-card:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow-md);
        }

        .feature-icon {
            width: 56px;
            height: 56px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            color: white;
            margin-bottom: 24px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
        }

        .feature-title {
            font-size: 18px;
            font-weight: 600;
            color: var(--darker);
            margin-bottom: 12px;
        }

        .feature-desc {
            font-size: 15px;
            color: var(--gray-dark);
            line-height: 1.6;
        }

        /* Footer */
        footer {
            background: var(--darker);
            color: white;
            padding: 80px 0 40px;
        }

        .footer-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 40px;
            margin-bottom: 40px;
        }

        .footer-logo {
            font-size: 20px;
            font-weight: 700;
            margin-bottom: 16px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .footer-logo i {
            color: var(--primary);
        }

        .footer-about {
            font-size: 14px;
            color: var(--gray);
            line-height: 1.7;
            margin-bottom: 16px;
        }

        .footer-social {
            display: flex;
            gap: 16px;
        }

        .social-link {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            transition: var(--transition);
        }

        .social-link:hover {
            background: var(--primary);
            transform: translateY(-2px);
        }

        .footer-title {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 16px;
            color: white;
        }

        .footer-links {
            list-style: none;
        }

        .footer-link {
            margin-bottom: 12px;
        }

        .footer-link a {
            color: var(--gray);
            text-decoration: none;
            font-size: 14px;
            transition: var(--transition);
        }

        .footer-link a:hover {
            color: white;
            padding-left: 4px;
        }

        .footer-bottom {
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding-top: 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .copyright {
            font-size: 13px;
            color: var(--gray);
        }

        .footer-legal {
            display: flex;
            gap: 24px;
        }

        .footer-legal a {
            color: var(--gray);
            text-decoration: none;
            font-size: 13px;
            transition: var(--transition);
        }

        .footer-legal a:hover {
            color: white;
        }

        /* Responsive */
        @media (max-width: 1024px) {
            .tool-container {
                grid-template-columns: 1fr;
            }
            
            .hero-title {
                font-size: 40px;
            }
        }

        @media (max-width: 768px) {
            .nav-links {
                display: none;
            }
            
            .hero-title {
                font-size: 32px;
            }
            
            .section-title {
                font-size: 28px;
            }
            
            .radio-group {
                flex-wrap: wrap;
            }
            
            .radio-option {
                flex: 1 0 calc(50% - 6px);
            }
        }

        @media (max-width: 480px) {
            .hero {
                padding: 120px 0 60px;
            }
            
            .hero-title {
                font-size: 28px;
            }
            
            .hero-subtitle {
                font-size: 16px;
            }
            
            .action-buttons {
                flex-direction: column;
            }
            
            .radio-option {
                flex: 1 0 100%;
            }
        }

        /* Animations */
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes slideUp {
            from { 
                opacity: 0;
                transform: translateY(20px);
            }
            to { 
                opacity: 1;
                transform: translateY(0);
            }
        }

        .animate-fade {
            animation: fadeIn 0.5s ease-out;
        }

        .animate-slide-up {
            animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Loading Spinner */
        .spinner {
            display: none;
            width: 48px;
            height: 48px;
            border: 5px solid rgba(99, 102, 241, 0.2);
            border-radius: 50%;
            border-top-color: var(--primary);
            animation: spin 1s ease-in-out infinite;
            margin: 32px auto;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        /* Toast Notification */
        .toast {
            position: fixed;
            bottom: 24px;
            right: 24px;
            padding: 16px 24px;
            background: var(--darker);
            color: white;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 1000;
            transform: translateY(100px);
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .toast.show {
            transform: translateY(0);
            opacity: 1;
        }

        .toast i {
            font-size: 20px;
        }

        .toast.success i {
            color: var(--secondary);
        }

        .toast.error i {
            color: var(--danger);
        }

        .toast-content {
            font-size: 14px;
        }

        .toast-close {
            margin-left: 16px;
            cursor: pointer;
            opacity: 0.7;
            transition: var(--transition);
        }

        .toast-close:hover {
            opacity: 1;
        }

        /* Tooltip */
        .tooltip {
            position: relative;
            display: inline-block;
        }

        .tooltip .tooltip-text {
            visibility: hidden;
            width: 200px;
            background-color: var(--darker);
            color: white;
            text-align: center;
            border-radius: var(--radius-sm);
            padding: 8px;
            position: absolute;
            z-index: 1;
            bottom: 125%;
            left: 50%;
            transform: translateX(-50%);
            opacity: 0;
            transition: var(--transition);
            font-size: 13px;
            font-weight: normal;
        }

        .tooltip .tooltip-text::after {
            content: '';
            position: absolute;
            top: 100%;
            left: 50%;
            margin-left: -5px;
            border-width: 5px;
            border-style: solid;
            border-color: var(--darker) transparent transparent transparent;
        }

        .tooltip:hover .tooltip-text {
            visibility: visible;
            opacity: 1;
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <div class="container header-container">
            <a href="/" class="logo">
                <i class="fas fa-compress-alt logo-icon"></i>
                <span>Imagify Pro</span>
            </a>
            <nav class="nav-links">
                <a href="/features" class="nav-link">Features</a>
                <a href="/how-it-works" class="nav-link">How It Works</a>
                <a href="/pricing" class="nav-link">Pricing</a>
                <a href="/blog" class="nav-link">Blog</a>
                <a href="/support" class="nav-link">Support</a>
            </nav>
            <div class="header-actions">
                <button class="btn btn-outline">Sign In</button>
                <button class="btn btn-primary">Get Pro</button>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container hero-container animate-slide-up">
            <div class="hero-badge">
                <i class="fas fa-bolt"></i>
                <span>Most Advanced Image Compression</span>
            </div>
            <h1 class="hero-title">Optimize Images Without Losing Quality</h1>
            <p class="hero-subtitle">Our intelligent compression algorithm reduces file size while preserving visual quality. Perfect for websites, apps, and social media.</p>
        </div>
    </section>

    <!-- Main Tool Section -->
    <section class="tool-section">
        <div class="container">
            <div class="tool-container">
                <!-- Upload & Settings Card -->
                <div class="upload-card glass animate-fade" style="animation-delay: 0.2s;">
                    <div class="card-header">
                        <h2 class="card-title">Upload & Settings</h2>
                        <div class="card-actions">
                            <button class="btn-icon tooltip" title="Reset all settings">
                                <i class="fas fa-undo"></i>
                            </button>
                            <button class="btn-icon tooltip" title="Save settings">
                                <i class="fas fa-save"></i>
                            </button>
                        </div>
                    </div>

                    <div class="upload-area" id="upload-area">
                        <i class="fas fa-cloud-upload-alt upload-icon"></i>
                        <p class="upload-text">Drag & drop your image here</p>
                        <p class="upload-subtext">or click to browse files (max 10MB)</p>
                        <input type="file" id="file-input" accept="image/jpeg, image/png, image/webp, image/avif">
                    </div>

                    <div class="file-info" id="file-info" style="display: none;">
                        <div class="file-name">
                            <i class="fas fa-image"></i>
                            <span id="filename">example.jpg</span>
                            <span class="file-size" id="filesize">2.4 MB</span>
                        </div>
                        <i class="fas fa-times file-remove" id="file-remove"></i>
                    </div>

                    <div class="settings-panel">
                        <div class="settings-group">
                            <h3 class="settings-title">
                                <i class="fas fa-sliders-h"></i>
                                Compression Settings
                            </h3>
                            <div class="slider-control">
                                <div class="slider-header">
                                    <span class="slider-label">Compression Level</span>
                                    <span class="slider-value" id="compression-value">Medium</span>
                                </div>
                                <div class="slider-container">
                                    <div class="slider-track" id="slider-track" style="width: 50%;"></div>
                                    <input type="range" min="0" max="100" value="50" class="slider-input" id="compression-slider">
                                </div>
                            </div>
                        </div>

                        <div class="settings-group">
                            <div class="switch-container">
                                <label class="switch-label">
                                    <i class="fas fa-magic"></i>
                                    Smart Optimization
                                </label>
                                <label class="switch">
                                    <input type="checkbox" checked>
                                    <span class="slider"></span>
                                </label>
                            </div>
                            <div class="switch-container">
                                <label class="switch-label">
                                    <i class="fas fa-eye"></i>
                                    Lossless Compression
                                </label>
                                <label class="switch">
                                    <input type="checkbox">
                                    <span class="slider"></span>
                                </label>
                            </div>
                            <div class="switch-container">
                                <label class="switch-label">
                                    <i class="fas fa-file-image"></i>
                                    Preserve Metadata
                                </label>
                                <label class="switch">
                                    <input type="checkbox" checked>
                                    <span class="slider"></span>
                                </label>
                            </div>
                        </div>

                        <div class="settings-group">
                            <h3 class="settings-title">
                                <i class="fas fa-file-export"></i>
                                Output Format
                            </h3>
                            <div class="radio-group">
                                <div class="radio-option">
                                    <input type="radio" name="format" id="format-jpg" value="jpg" checked>
                                    <label class="radio-label" for="format-jpg">
                                        <i class="fas fa-file-image"></i>
                                        <span class="format-name">JPG</span>
                                        <span class="format-desc">Best for photos</span>
                                    </label>
                                </div>
                                <div class="radio-option">
                                    <input type="radio" name="format" id="format-png" value="png">
                                    <label class="radio-label" for="format-png">
                                        <i class="fas fa-file-image"></i>
                                        <span class="format-name">PNG</span>
                                        <span class="format-desc">Transparency</span>
                                    </label>
                                </div>
                                <div class="radio-option">
                                    <input type="radio" name="format" id="format-webp" value="webp">
                                    <label class="radio-label" for="format-webp">
                                        <i class="fas fa-file-image"></i>
                                        <span class="format-name">WebP</span>
                                        <span class="format-desc">Modern format</span>
                                    </label>
                                </div>
                                <div class="radio-option">
                                    <input type="radio" name="format" id="format-avif" value="avif">
                                    <label class="radio-label" for="format-avif">
                                        <i class="fas fa-file-image"></i>
                                        <span class="format-name">AVIF</span>
                                        <span class="format-desc">Cutting-edge</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="action-buttons">
                        <button class="btn btn-primary btn-compress" id="compress-btn">
                            <i class="fas fa-compress-alt"></i>
                            Compress Image
                        </button>
                    </div>
                </div>

                <!-- Preview Card -->
                <div class="preview-card glass animate-fade" style="animation-delay: 0.4s;">
                    <div class="preview-header">
                        <h2 class="preview-title">Compression Results</h2>
                        <div class="spinner" id="spinner"></div>
                    </div>

                    <div class="preview-tabs">
                        <div class="preview-tab active" data-tab="comparison">Comparison</div>
                        <div class="preview-tab" data-tab="stats">Statistics</div>
                    </div>

                    <!-- Comparison View -->
                    <div class="comparison-view active" id="comparison-view">
                        <div class="image-comparison" id="image-comparison">
                            <div class="comparison-before">
                                <img id="original-img" src="" alt="Original image">
                            </div>
                            <div class="comparison-after">
                                <img id="compressed-img" src="" alt="Compressed image">
                            </div>
                            <div class="comparison-handle">
                                <i class="fas fa-arrows-alt-h"></i>
                            </div>
                        </div>

                        <div class="comparison-stats">
                            <div class="stat-card">
                                <div class="stat-title">Original Size</div>
                                <div class="stat-value" id="original-size">2.4 MB</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-title">Compressed Size</div>
                                <div class="stat-value" id="compressed-size">1.2 MB</div>
                                <div class="stat-diff" id="savings">50% smaller</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-title">Dimensions</div>
                                <div class="stat-value" id="dimensions">1920 × 1080</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-title">Format</div>
                                <div class="stat-value" id="format">JPG → WebP</div>
                                <div class="stat-diff">Better compression</div>
                            </div>
                        </div>
                    </div>

                    <!-- Stats View -->
                    <div class="stats-view" id="stats-view">
                        <div class="stats-chart">
                            <canvas id="stats-chart"></canvas>
                        </div>
                        <div class="stat-card">
                            <div class="stat-title">Estimated Loading Time</div>
                            <div class="stat-value" id="loading-time">1.2s → 0.6s</div>
                            <div class="stat-diff">50% faster</div>
                        </div>
                    </div>

                    <!-- Download Card -->
                    <div class="download-card animate-fade" id="download-card" style="display: none;">
                        <i class="fas fa-file-download download-icon"></i>
                        <h3 class="download-title">Compression Complete!</h3>
                        <p class="download-text">Your image has been optimized and is ready to download</p>
                        <button class="btn download-btn" id="download-btn">
                            <i class="fas fa-download"></i>
                            Download Image
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
        <div class="container">
            <div class="section-header animate-slide-up">
                <h2 class="section-title">Why Choose Our Image Compressor</h2>
                <p class="section-subtitle">Advanced technology meets user-friendly design for all your image optimization needs</p>
            </div>

            <div class="features-grid">
                <div class="feature-card glass animate-fade" style="animation-delay: 0.2s;">
                    <div class="feature-icon">
                        <i class="fas fa-rocket"></i>
                    </div>
                    <h3 class="feature-title">Lightning Fast Processing</h3>
                    <p class="feature-desc">Our cloud-powered infrastructure compresses images in seconds, no matter the size or quantity.</p>
                </div>

                <div class="feature-card glass animate-fade" style="animation-delay: 0.3s;">
                    <div class="feature-icon">
                        <i class="fas fa-lock"></i>
                    </div>
                    <h3 class="feature-title">Privacy Focused</h3>
                    <p class="feature-desc">All processing happens in your browser. We never upload your images to our servers.</p>
                </div>

                <div class="feature-card glass animate-fade" style="animation-delay: 0.4s;">
                    <div class="feature-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <h3 class="feature-title">Smart Optimization</h3>
                    <p class="feature-desc">Intelligent algorithms analyze each image to apply the perfect compression settings.</p>
                </div>

                <div class="feature-card glass animate-fade" style="animation-delay: 0.5s;">
                    <div class="feature-icon">
                        <i class="fas fa-mobile-alt"></i>
                    </div>
                    <h3 class="feature-title">Fully Responsive</h3>
                    <p class="feature-desc">Works perfectly on all devices from desktop to mobile with our adaptive interface.</p>
                </div>

                <div class="feature-card glass animate-fade" style="animation-delay: 0.6s;">
                    <div class="feature-icon">
                        <i class="fas fa-bolt"></i>
                    </div>
                    <h3 class="feature-title">Modern Formats</h3>
                    <p class="feature-desc">Supports next-gen formats like WebP and AVIF for superior compression ratios.</p>
                </div>

                <div class="feature-card glass animate-fade" style="animation-delay: 0.7s;">
                    <div class="feature-icon">
                        <i class="fas fa-cog"></i>
                    </div>
                    <h3 class="feature-title">Advanced Controls</h3>
                    <p class="feature-desc">Fine-tune every aspect of compression with our professional-grade settings panel.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <div class="footer-logo">
                        <i class="fas fa-compress-alt"></i>
                        <span>Imagify Pro</span>
                    </div>
                    <p class="footer-about">
                        The most advanced image compression tool on the web. Optimize your images for faster websites and apps without sacrificing quality.
                    </p>
                    <div class="footer-social">
                        <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="social-link"><i class="fab fa-github"></i></a>
                    </div>
                </div>

                <div class="footer-col">
                    <h4 class="footer-title">Product</h4>
                    <ul class="footer-links">
                        <li class="footer-link"><a href="#">Features</a></li>
                        <li class="footer-link"><a href="#">Pricing</a></li>
                        <li class="footer-link"><a href="#">API</a></li>
                        <li class="footer-link"><a href="#">Integrations</a></li>
                        <li class="footer-link"><a href="#">Changelog</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-title">Resources</h4>
                    <ul class="footer-links">
                        <li class="footer-link"><a href="#">Documentation</a></li>
                        <li class="footer-link"><a href="#">Tutorials</a></li>
                        <li class="footer-link"><a href="#">Blog</a></li>
                        <li class="footer-link"><a href="#">Community</a></li>
                        <li class="footer-link"><a href="#">Web Standards</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-title">Company</h4>
                    <ul class="footer-links">
                        <li class="footer-link"><a href="#">About Us</a></li>
                        <li class="footer-link"><a href="#">Careers</a></li>
                        <li class="footer-link"><a href="#">Privacy</a></li>
                        <li class="footer-link"><a href="#">Terms</a></li>
                        <li class="footer-link"><a href="#">Contact</a></li>
                    </ul>
                </div>
            </div>

            <div class="footer-bottom">
                <p class="copyright">© 2023 Imagify Pro. All rights reserved.</p>
                <div class="footer-legal">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Cookie Policy</a>
                </div>
            </div>
        </div>
    </footer>

    <!-- Toast Notification -->
    <div class="toast" id="toast">
        <i class="fas fa-check-circle"></i>
        <div class="toast-content" id="toast-content">Image compressed successfully!</div>
        <i class="fas fa-times toast-close" id="toast-close"></i>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const uploadArea = document.getElementById('upload-area');
            const fileInput = document.getElementById('file-input');
            const fileInfo = document.getElementById('file-info');
            const fileName = document.getElementById('filename');
            const fileSize = document.getElementById('filesize');
            const fileRemove = document.getElementById('file-remove');
            const compressionSlider = document.getElementById('compression-slider');
            const sliderTrack = document.getElementById('slider-track');
            const compressionValue = document.getElementById('compression-value');
            const compressBtn = document.getElementById('compress-btn');
            const spinner = document.getElementById('spinner');
            const originalImg = document.getElementById('original-img');
            const compressedImg = document.getElementById('compressed-img');
            const originalSize = document.getElementById('original-size');
            const compressedSize = document.getElementById('compressed-size');
            const savings = document.getElementById('savings');
            const dimensions = document.getElementById('dimensions');
            const downloadCard = document.getElementById('download-card');
            const downloadBtn = document.getElementById('download-btn');
            const previewTabs = document.querySelectorAll('.preview-tab');
            const comparisonView = document.getElementById('comparison-view');
            const statsView = document.getElementById('stats-view');
            const toast = document.getElementById('toast');
            const toastContent = document.getElementById('toast-content');
            const toastClose = document.getElementById('toast-close');
            const imageComparison = document.getElementById('image-comparison');
            const comparisonHandle = imageComparison.querySelector('.comparison-handle');
            const comparisonBefore = imageComparison.querySelector('.comparison-before');
            
            // Variables
            let selectedFile = null;
            let compressedImageBlob = null;
            let isDragging = false;
            
            // Initialize Chart
            const ctx = document.getElementById('stats-chart').getContext('2d');
            const chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Original', 'Compressed'],
                    datasets: [{
                        label: 'File Size (KB)',
                        data: [2400, 1200],
                        backgroundColor: [
                            'rgba(99, 102, 241, 0.7)',
                            'rgba(16, 185, 129, 0.7)'
                        ],
                        borderColor: [
                            'rgba(99, 102, 241, 1)',
                            'rgba(16, 185, 129, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    },
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
            
            // Event Listeners
            uploadArea.addEventListener('click', () => fileInput.click());
            
            fileInput.addEventListener('change', () => {
                if (fileInput.files.length) {
                    handleFileSelection(fileInput.files[0]);
                }
            });
            
            uploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadArea.classList.add('active');
            });
            
            uploadArea.addEventListener('dragleave', () => {
                uploadArea.classList.remove('active');
            });
            
            uploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadArea.classList.remove('active');
                
                if (e.dataTransfer.files.length) {
                    handleFileSelection(e.dataTransfer.files[0]);
                }
            });
            
            fileRemove.addEventListener('click', (e) => {
                e.stopPropagation();
                resetFileSelection();
            });
            
            compressionSlider.addEventListener('input', updateCompressionLevel);
            
            compressBtn.addEventListener('click', compressImage);
            
            downloadBtn.addEventListener('click', downloadImage);
            
            previewTabs.forEach(tab => {
                tab.addEventListener('click', switchTab);
            });
            
            toastClose.addEventListener('click', hideToast);
            
            // Image comparison drag handler
            comparisonHandle.addEventListener('mousedown', startDragging);
            document.addEventListener('mousemove', handleDragging);
            document.addEventListener('mouseup', stopDragging);
            
            // Functions
            function handleFileSelection(file) {
                // Validate file
                if (!file.type.match('image.*')) {
                    showToast('Please select an image file', 'error');
                    return;
                }
                
                if (file.size > 10 * 1024 * 1024) {
                    showToast('File size exceeds 10MB limit', 'error');
                    return;
                }
                
                selectedFile = file;
                
                // Update UI
                fileName.textContent = file.name;
                fileSize.textContent = formatFileSize(file.size);
                fileInfo.style.display = 'flex';
                uploadArea.style.display = 'none';
                
                // Display preview
                const reader = new FileReader();
                reader.onload = function(e) {
                    originalImg.src = e.target.result;
                    compressedImg.src = e.target.result;
                    
                    // Set initial stats
                    originalSize.textContent = formatFileSize(file.size);
                    dimensions.textContent = 'Loading...';
                    
                    // Get image dimensions
                    const img = new Image();
                    img.onload = function() {
                        dimensions.textContent = `${img.width} × ${img.height}`;
                    };
                    img.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
            
            function resetFileSelection() {
                selectedFile = null;
                fileInput.value = '';
                fileInfo.style.display = 'none';
                uploadArea.style.display = 'block';
                downloadCard.style.display = 'none';
                originalImg.src = '';
                compressedImg.src = '';
            }
            
            function updateCompressionLevel() {
                const value = compressionSlider.value;
                sliderTrack.style.width = `${value}%`;
                
                // Update label
                if (value < 20) {
                    compressionValue.textContent = 'Minimum';
                } else if (value < 40) {
                    compressionValue.textContent = 'Low';
                } else if (value < 60) {
                    compressionValue.textContent = 'Medium';
                } else if (value < 80) {
                    compressionValue.textContent = 'High';
                } else {
                    compressionValue.textContent = 'Maximum';
                }
            }
            
            async function compressImage() {
                if (!selectedFile) {
                    showToast('Please select an image first', 'error');
                    return;
                }
                
                // Show loading state
                spinner.style.display = 'block';
                compressBtn.disabled = true;
                compressBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Compressing...';
                
                try {
                    // Simulate compression (in a real app, you would use actual compression logic)
                    await simulateCompression();
                    
                    // Update UI with results
                    const originalSizeBytes = selectedFile.size;
                    const compressionRatio = 1 - (compressionSlider.value / 100) * 0.8; // Simulate better savings
                    const compressedSizeBytes = Math.round(originalSizeBytes * compressionRatio);
                    
                    compressedSize.textContent = formatFileSize(compressedSizeBytes);
                    const savingsPercent = Math.round((1 - (compressedSizeBytes / originalSizeBytes)) * 100);
                    savings.textContent = `${savingsPercent}% smaller`;
                    
                    // Update chart
                    chart.data.datasets[0].data = [
                        Math.round(originalSizeBytes / 1024),
                        Math.round(compressedSizeBytes / 1024)
                    ];
                    chart.update();
                    
                    // Show download card
                    downloadCard.style.display = 'block';
                    
                    showToast('Image compressed successfully!', 'success');
                } catch (error) {
                    console.error('Compression error:', error);
                    showToast('Error compressing image', 'error');
                } finally {
                    spinner.style.display = 'none';
                    compressBtn.disabled = false;
                    compressBtn.innerHTML = '<i class="fas fa-compress-alt"></i> Compress Image';
                }
            }
            
            function simulateCompression() {
                return new Promise(resolve => {
                    setTimeout(() => {
                        // In a real implementation, you would:
                        // 1. Load the image into a canvas
                        // 2. Apply compression based on settings
                        // 3. Convert to selected format if needed
                        // 4. Get the compressed data as a blob
                        
                        // For this demo, we'll just pretend to compress
                        compressedImageBlob = new Blob([selectedFile], { type: selectedFile.type });
                        resolve();
                    }, 2000);
                });
            }
            
            function downloadImage() {
                if (!compressedImageBlob) {
                    showToast('No compressed image available', 'error');
                    return;
                }
                
                const format = document.querySelector('input[name="format"]:checked').value;
                const fileExt = format === 'original' ? 
                    selectedFile.name.split('.').pop() : 
                    format;
                
                const fileName = selectedFile.name.replace(/\.[^/.]+$/, '') + '_compressed.' + fileExt;
                
                const url = URL.createObjectURL(compressedImageBlob);
                const a = document.createElement('a');
                a.href = url;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                
                showToast('Download started', 'success');
            }
            
            function switchTab(e) {
                const tab = e.target;
                const tabName = tab.getAttribute('data-tab');
                
                // Update active tab
                previewTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Show corresponding view
                comparisonView.classList.remove('active');
                statsView.classList.remove('active');
                
                if (tabName === 'comparison') {
                    comparisonView.classList.add('active');
                } else {
                    statsView.classList.add('active');
                }
            }
            
            function showToast(message, type) {
                toast.className = `toast ${type}`;
                toastContent.textContent = message;
                
                // Set icon based on type
                const icon = toast.querySelector('i');
                icon.className = type === 'success' ? 
                    'fas fa-check-circle' : 
                    'fas fa-exclamation-circle';
                
                toast.classList.add('show');
                
                // Auto-hide after 5 seconds
                setTimeout(hideToast, 5000);
            }
            
            function hideToast() {
                toast.classList.remove('show');
            }
            
            function formatFileSize(bytes) {
                if (bytes === 0) return '0 Bytes';
                const k = 1024;
                const sizes = ['Bytes', 'KB', 'MB', 'GB'];
                const i = Math.floor(Math.log(bytes) / Math.log(k));
                return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
            }
            
            // Image comparison drag functions
            function startDragging(e) {
                isDragging = true;
                document.body.style.cursor = 'ew-resize';
                e.preventDefault();
            }
            
            function handleDragging(e) {
                if (!isDragging) return;
                
                const rect = imageComparison.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const width = imageComparison.offsetWidth;
                
                let percentage = (x / width) * 100;
                percentage = Math.max(0, Math.min(100, percentage));
                
                comparisonBefore.style.width = `${percentage}%`;
                comparisonHandle.style.left = `${percentage}%`;
            }
            
            function stopDragging() {
                isDragging = false;
                document.body.style.cursor = '';
            }
            
            // Initialize
            updateCompressionLevel();
        });
    </script>
</body>
</html>