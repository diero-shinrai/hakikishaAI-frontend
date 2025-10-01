// Enhanced Hakikisha AI Chatbot with Troubleshooting Guide Fixes
class HakikishaAIChatbot {
    constructor() {
        this.isOpen = false;
        this.sessionId = this.generateSessionId();
        this.apiEndpoint = 'https://2sl1bqwlsc.execute-api.us-east-1.amazonaws.com/prod/chatbot';
        this.conversationContext = [];
        this.lastIntent = null;
        this.confidenceThreshold = 0.35; // Lowered per troubleshooting guide
        this.init();
    }

    init() {
        this.attachEventListeners();
        this.addWelcomeMessage();
    }

    generateSessionId() {
        return 'session_' + Math.random().toString(36).substr(2, 9);
    }

    attachEventListeners() {
        const toggle = document.getElementById('chatbot-toggle');
        const close = document.getElementById('chatbot-close');
        const send = document.getElementById('chatbot-send');
        const input = document.getElementById('chatbot-input');

        if (toggle) toggle.addEventListener('click', () => this.toggleChat());
        if (close) close.addEventListener('click', () => this.closeChat());
        if (send) send.addEventListener('click', () => this.sendMessage());
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendMessage();
            });
        }
    }

    toggleChat() {
        const container = document.getElementById('chatbot-container');
        if (container) {
            this.isOpen = !this.isOpen;
            container.style.display = this.isOpen ? 'flex' : 'none';
        }
    }

    closeChat() {
        const container = document.getElementById('chatbot-container');
        if (container) {
            this.isOpen = false;
            container.style.display = 'none';
        }
    }

    addWelcomeMessage() {
        setTimeout(() => {
            this.addMessage("Hello! I'm your Hakikisha AI assistant. I can provide detailed information about our eKYC identity verification, intelligent document processing, and generative BI solutions. What would you like to know?", 'bot');
        }, 1000);
    }

    async sendMessage() {
        const input = document.getElementById('chatbot-input');
        const message = input.value.trim();
        
        if (!message) return;

        this.addMessage(message, 'user');
        this.conversationContext.push({role: 'user', message: message, timestamp: Date.now()});
        input.value = '';

        // Enhanced intent recognition per troubleshooting guide
        const intent = this.recognizeIntent(message);
        this.lastIntent = intent;
        
        this.addMessage("Processing your request...", 'bot', 'typing');

        setTimeout(() => {
            const response = this.handleIntent(intent, message);
            this.removeTypingIndicator();
            this.addMessage(response, 'bot');
            this.conversationContext.push({role: 'bot', message: response, timestamp: Date.now()});
        }, 1500);
    }

    recognizeIntent(message) {
        const msg = message.toLowerCase();
        
        // Enhanced utterance matching per troubleshooting guide
        const intentPatterns = {
            'GetProductFeatures': [
                'provide me with features', 'what are the features', 'show me features',
                'tell me about features', 'list the features', 'list features',
                'what can your', 'features of', 'ekyc features', 'document processing features',
                'what does your solution offer', 'capabilities', 'functionality',
                'what it does', 'feature', 'features'
            ],
            'GetSolutionInfo': [
                'tell me about', 'what is', 'explain', 'describe', 'overview',
                'solution', 'ekyc solution', 'document processing', 'generative bi'
            ],
            'GetTechnicalSpecs': [
                'technology', 'tech', 'how does', 'powered by', 'technical',
                'specs', 'specifications', 'architecture', 'how it works'
            ],
            'GetPricing': [
                'price', 'cost', 'pricing', 'how much', 'investment', 'plans'
            ],
            'GetBenefits': [
                'benefits', 'advantages', 'value', 'why choose', 'roi',
                'return on investment', 'business value'
            ],
            'RequestDemo': [
                'demo', 'demonstration', 'show me', 'contact', 'meeting',
                'sales', 'schedule', 'book'
            ],
            'CollectFeedback': [
                'feedback', 'issue', 'problem', 'not working', 'error',
                'complaint', 'suggestion', 'improve'
            ]
        };

        // Find best matching intent with confidence scoring
        let bestMatch = { intent: 'FallbackIntent', confidence: 0 };
        
        for (const [intent, patterns] of Object.entries(intentPatterns)) {
            for (const pattern of patterns) {
                if (msg.includes(pattern)) {
                    const confidence = this.calculateConfidence(msg, pattern);
                    if (confidence > bestMatch.confidence && confidence >= this.confidenceThreshold) {
                        bestMatch = { intent, confidence, pattern };
                    }
                }
            }
        }

        console.log(`Intent Recognition: ${bestMatch.intent} (confidence: ${bestMatch.confidence})`);
        return bestMatch;
    }

    calculateConfidence(message, pattern) {
        // Simple confidence calculation based on pattern match
        const words = message.split(' ');
        const patternWords = pattern.split(' ');
        const matchedWords = patternWords.filter(word => message.includes(word));
        return matchedWords.length / patternWords.length;
    }

    handleIntent(intentMatch, message) {
        const { intent, confidence } = intentMatch;
        const msg = message.toLowerCase();

        try {
            switch (intent) {
                case 'GetProductFeatures':
                    return this.handleProductFeatures(msg);
                
                case 'GetSolutionInfo':
                    return this.handleSolutionInfo(msg);
                
                case 'GetTechnicalSpecs':
                    return this.handleTechnicalSpecs(msg);
                
                case 'GetPricing':
                    return this.handlePricing(msg);
                
                case 'GetBenefits':
                    return this.handleBenefits(msg);
                
                case 'RequestDemo':
                    return this.handleDemoRequest(msg);
                
                case 'CollectFeedback':
                    return this.handleFeedback(msg);
                
                default:
                    return this.handleFallback(msg);
            }
        } catch (error) {
            console.error('Intent handling error:', error);
            return this.createErrorResponse();
        }
    }

    handleProductFeatures(message) {
        // Determine solution type from message
        const solutionType = this.extractSolutionType(message);
        
        if (!solutionType) {
            return "I can provide detailed features for our three main solutions. Which would you like to learn about?\n\n1. **eKYC Identity Verification** - Real-time identity verification and customer onboarding\n2. **Intelligent Document Processing** - Automated document extraction and analysis\n3. **Generative Business Intelligence** - Natural language data analytics\n\nPlease specify which solution interests you most.";
        }

        return this.getSolutionFeatures(solutionType);
    }

    extractSolutionType(message) {
        if (message.includes('ekyc') || message.includes('identity') || message.includes('kyc')) {
            return 'eKYC';
        }
        if (message.includes('document') || message.includes('processing') || message.includes('idp')) {
            return 'IDP';
        }
        if (message.includes('bi') || message.includes('business intelligence') || message.includes('generative') || message.includes('analytics')) {
            return 'GenBI';
        }
        return null;
    }

    getSolutionFeatures(solutionType) {
        const featuresDB = {
            'eKYC': {
                title: 'eKYC Identity Verification Features',
                features: [
                    'AI-powered document analysis with 200+ document types support',
                    'Real-time biometric matching and liveness detection',
                    'Advanced fraud detection with ML algorithms',
                    'Sub-second processing with 99.9% accuracy',
                    'Global compliance with KYC/AML regulations',
                    'Multi-language OCR and document parsing',
                    'Risk scoring and decision automation',
                    'API-first architecture for seamless integration'
                ],
                specs: {
                    'Processing Time': 'Sub-second response',
                    'Accuracy': '99.9%',
                    'Document Types': '200+',
                    'Languages': '50+',
                    'Uptime SLA': '99.99%'
                }
            },
            'IDP': {
                title: 'Intelligent Document Processing Features',
                features: [
                    'Intelligent document classification and routing',
                    'Advanced OCR with handwriting recognition',
                    'Structured data extraction from unstructured documents',
                    'Table and form processing capabilities',
                    'Multi-format support (PDF, images, scanned documents)',
                    'Automated quality validation and confidence scoring',
                    'Human-in-the-loop workflow integration',
                    'Batch and real-time processing options'
                ],
                specs: {
                    'Formats Supported': 'PDF, JPG, PNG, TIFF, DOC',
                    'Processing Capacity': '10,000+ documents/hour',
                    'Extraction Accuracy': '98.5%',
                    'Languages': '100+',
                    'Max File Size': '50MB'
                }
            },
            'GenBI': {
                title: 'Generative Business Intelligence Features',
                features: [
                    'Natural language query interface',
                    'Automated insight generation and recommendations',
                    'Real-time dashboard creation from descriptions',
                    'Multi-source data integration and harmonization',
                    'Predictive analytics with ML models',
                    'Interactive visualizations and reports',
                    'Collaborative workspace with sharing capabilities',
                    'Mobile-responsive design for on-the-go access'
                ],
                specs: {
                    'Data Sources': '50+ connectors',
                    'Query Response': '<3 seconds',
                    'Concurrent Users': '10,000+',
                    'Data Refresh': 'Real-time',
                    'Chart Types': '25+'
                }
            }
        };

        const solution = featuresDB[solutionType];
        if (!solution) return this.handleFallback();

        let response = `**${solution.title}:**\n\n`;
        
        solution.features.forEach((feature, index) => {
            response += `${index + 1}. ${feature}\n`;
        });

        response += `\n**Technical Specifications:**\n`;
        Object.entries(solution.specs).forEach(([key, value]) => {
            response += `• ${key}: ${value}\n`;
        });

        response += `\nWould you like me to elaborate on any specific feature or provide more technical details?`;

        return response;
    }

    handleSolutionInfo(message) {
        const solutionType = this.extractSolutionType(message);
        
        const solutionInfo = {
            'eKYC': "Our eKYC (Electronic Know Your Customer) solution provides comprehensive identity verification for financial institutions and businesses. It combines AI-powered document analysis, biometric verification, and real-time fraud detection to verify customer identities instantly, enabling secure and compliant customer onboarding.",
            'IDP': "Our Intelligent Document Processing (IDP) solution transforms how businesses handle documents by using advanced AI and machine learning. It automatically extracts, classifies, and processes business documents including invoices, contracts, forms, and unstructured data with 95%+ accuracy.",
            'GenBI': "Our Generative Business Intelligence platform revolutionizes how organizations interact with data by combining large language models with business intelligence. Users can ask questions in natural language and receive instant insights, automated reports, and predictive analytics."
        };

        if (solutionType && solutionInfo[solutionType]) {
            return solutionInfo[solutionType];
        }

        return "I can provide detailed information about our three main AI solutions:\n\n1. **eKYC Identity Verification** - Comprehensive identity verification and customer onboarding\n2. **Intelligent Document Processing** - Automated document extraction and analysis\n3. **Generative Business Intelligence** - Natural language data analytics\n\nWhich solution would you like to learn more about?";
    }

    handleTechnicalSpecs(message) {
        const solutionType = this.extractSolutionType(message);
        
        if (solutionType === 'eKYC') {
            return "Our eKYC solution is powered by: Amazon Rekognition for advanced facial analysis and biometric matching, Amazon Textract for document OCR and data extraction, Amazon Bedrock for AI-powered risk assessment, Custom ML models for fraud detection and document tampering identification, Computer Vision algorithms for liveness detection, and Real-time processing engines that deliver sub-second verification results.";
        }
        
        if (solutionType === 'IDP') {
            return "Our Document Processing technology stack includes: Advanced OCR engines with 99%+ accuracy for both printed and handwritten text, Natural Language Processing (NLP) for understanding document context and extracting meaningful data, Computer Vision for document classification and layout analysis, Machine Learning workflows for automated routing and approval processes, Amazon Textract for intelligent document analysis, and Cloud-native architecture with real-time processing capabilities.";
        }
        
        if (solutionType === 'GenBI') {
            return "Generative BI is powered by: Large Language Models (LLMs) for natural language understanding and generation, Amazon Bedrock for foundation model access and customization, Advanced analytics engines for real-time data processing, Machine Learning algorithms for predictive analytics and pattern recognition, Natural Language Processing for query interpretation, and Integration APIs connecting to 100+ data sources including databases, cloud platforms, and business applications.";
        }

        return "I can provide technical specifications for our AI solutions. Which technology stack interests you: eKYC identity verification, intelligent document processing, or generative business intelligence?";
    }

    handlePricing(message) {
        return "Our transparent pricing structure: eKYC Identity Verification starts at $0.50 per verification with volume discounts up to 60% for enterprise customers. Intelligent Document Processing starts at $0.10 per document processed with bulk pricing available. Generative Business Intelligence starts at $50 per user per month with enterprise features. All plans include technical support, comprehensive documentation, API access, and SLA guarantees. Enterprise packages offer unlimited usage, dedicated support, custom integrations, and priority processing. Contact hello@hakikisha-ai.com for volume pricing and custom enterprise solutions.";
    }

    handleBenefits(message) {
        const solutionType = this.extractSolutionType(message);
        
        const benefits = {
            'eKYC': "eKYC benefits include: 95% reduction in manual review processes, 80% faster customer onboarding (from days to minutes), 99.9% system uptime with enterprise SLA, significant cost savings on compliance operations, enhanced customer experience with instant verification, comprehensive audit trails for regulatory compliance, and scalable architecture supporting millions of verifications daily. Customers typically see ROI within 3-6 months.",
            'IDP': "Document processing benefits: 90% reduction in manual data entry, 95%+ accuracy in data extraction (vs 70% manual accuracy), 80% faster document processing cycles, elimination of human errors and inconsistencies, 24/7 automated processing capabilities, seamless integration with existing ERP and CRM systems, comprehensive audit trails for compliance, and significant cost savings on operational overhead. Most customers achieve full ROI within 6-12 months.",
            'GenBI': "Generative BI benefits: 80% reduction in time-to-insight (from weeks to minutes), democratized data access enabling all employees to be data-driven, elimination of complex SQL query writing, automated discovery of hidden patterns and trends, real-time decision support with actionable insights, reduced dependency on technical teams and data analysts, improved data literacy across the entire organization, and faster ROI on data investments."
        };

        if (solutionType && benefits[solutionType]) {
            return benefits[solutionType];
        }

        return "Our AI solutions deliver significant business benefits across all areas. Which solution's benefits interest you most: eKYC (customer onboarding efficiency), Document Processing (operational automation), or Generative BI (data-driven insights)?";
    }

    handleDemoRequest(message) {
        return "I'd be happy to arrange a personalized demo of our AI solutions! Our technical team can provide live demonstrations of eKYC identity verification, intelligent document processing, and generative BI capabilities. We'll customize the demo to your specific use cases, industry requirements, and integration needs. You can contact us at hello@hakikisha-ai.com or use our contact form to schedule a meeting. We typically respond within 2 hours during business hours and can arrange demos within 24-48 hours.";
    }

    handleFeedback(message) {
        return "Thank you for wanting to provide feedback! I'd be happy to help address any issues or collect your suggestions. To provide the most helpful response, could you specify which solution you're referring to (eKYC, Document Processing, or Generative BI) and describe the specific issue or feedback you have? This allows me to access relevant documentation and resolution information to better assist you.";
    }

    handleFallback(message) {
        // Enhanced fallback per troubleshooting guide
        return "I want to help you learn about our AI solutions. I can provide detailed information about:\n\n• **Features & Capabilities** - What our solutions can do\n• **Technical Specifications** - How our technology works\n• **Benefits & ROI** - Business value and outcomes\n• **Pricing & Plans** - Investment and cost structure\n• **Demos & Contact** - Personalized demonstrations\n\nWhat specific aspect would you like to explore? You can ask about eKYC, Document Processing, or Generative BI solutions.";
    }

    createErrorResponse() {
        return "I'm experiencing a temporary issue processing your request. Please try rephrasing your question, and I'll do my best to help you with information about our eKYC, Document Processing, or Generative BI solutions.";
    }

    removeTypingIndicator() {
        const typing = document.querySelector('.typing-indicator');
        if (typing) typing.remove();
    }

    addMessage(message, sender, type = 'normal') {
        const messages = document.getElementById('chatbot-messages');
        if (!messages) return;

        const messageDiv = document.createElement('div');
        if (type === 'typing') messageDiv.className = 'typing-indicator';
        
        messageDiv.style.cssText = `
            margin-bottom: 12px;
            padding: 12px 16px;
            border-radius: 12px;
            max-width: 85%;
            line-height: 1.6;
            font-size: 14px;
            white-space: pre-line;
            ${sender === 'user' 
                ? 'background: #667eea; color: white; margin-left: auto; text-align: right;' 
                : 'background: #f8f9fa; color: #333; margin-right: auto; border: 1px solid #e9ecef;'
            }
            ${type === 'typing' ? 'font-style: italic; opacity: 0.7;' : ''}
        `;
        messageDiv.textContent = message;
        messages.appendChild(messageDiv);
        messages.scrollTop = messages.scrollHeight;
    }
}
