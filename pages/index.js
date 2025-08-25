import { useState } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import UploadBox from '../components/UploadBox';
import ProgressSteps from '../components/ProgressSteps';
import LanguageToggle from '../components/LanguageToggle';

export default function Home() {
  const [language, setLanguage] = useState('en');
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);
  const router = useRouter();

  const steps = [
    { name: language === 'en' ? 'Upload Document' : 'दस्तावेज़ अपलोड करें', icon: '📄' },
    { name: language === 'en' ? 'Extract Text' : 'टेक्स्ट निकालें', icon: '🔍' },
    { name: language === 'en' ? 'Parse Results' : 'परिणाम विश्लेषण', icon: '📊' },
    { name: language === 'en' ? 'Generate Explanation' : 'व्याख्या बनाएं', icon: '💡' },
    { name: language === 'en' ? 'Create Report' : 'रिपोर्ट बनाएं', icon: '📋' }
  ];

  const handleFileUpload = async (file) => {
    setUploadedFile(file);
    setProcessing(true);
    setCurrentStep(0);

    try {
      // Prepare file data for API
      const fileData = await fileToBase64(file);
      
      // Call Portia agent to execute workflow
      const response = await fetch('/api/portia_agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'execute',
          file: file.name,
          fileData: fileData,
          language: language
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Store results in sessionStorage and navigate to results page
        sessionStorage.setItem('medReportResults', JSON.stringify(result));
        router.push('/results');
      } else {
        throw new Error(result.error || 'Processing failed');
      }

    } catch (error) {
      console.error('Processing error:', error);
      alert(language === 'en' 
        ? `Error processing file: ${error.message}`
        : `फाइल प्रोसेसिंग में त्रुटि: ${error.message}`
      );
      setProcessing(false);
      setCurrentStep(0);
    }
  };

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  return (
    <>
      <Head>
        <title>MED EXPLAIN - AI-Powered Medical Report Analysis</title>
        <meta name="description" content="Upload your medical reports and get AI-powered explanations in plain language" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-medical-50 via-white to-blue-50">
        <Navbar language={language} />
        
        <div className="container mx-auto px-4 py-8">
          {/* Language Toggle */}
          <div className="flex justify-end mb-6">
            <LanguageToggle language={language} onLanguageChange={setLanguage} />
          </div>

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="gradient-medical bg-clip-text text-transparent">MED EXPLAIN</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {language === 'en' 
                ? 'Upload your medical reports and get AI-powered explanations in plain language. Understand your health data with confidence.'
                : 'अपनी चिकित्सा रिपोर्ट अपलोड करें और सरल भाषा में AI-संचालित व्याख्या प्राप्त करें। अपने स्वास्थ्य डेटा को आत्मविश्वास के साथ समझें।'
              }
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <div className="medical-card text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'Smart OCR' : 'स्मार्ट OCR'}
              </h3>
              <p className="text-gray-600">
                {language === 'en' 
                  ? 'Advanced text extraction from PDFs and images with high accuracy'
                  : 'उच्च सटीकता के साथ PDF और छवियों से उन्नत टेक्स्ट निष्कर्षण'
                }
              </p>
            </div>

            <div className="medical-card text-center">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'AI Analysis' : 'AI विश्लेषण'}
              </h3>
              <p className="text-gray-600">
                {language === 'en' 
                  ? 'Intelligent interpretation of lab results against medical reference ranges'
                  : 'चिकित्सा संदर्भ श्रेणियों के विरुद्ध लैब परिणामों की बुद्धिमान व्याख्या'
                }
              </p>
            </div>

            <div className="medical-card text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'Visual Reports' : 'दृश्य रिपोर्ट'}
              </h3>
              <p className="text-gray-600">
                {language === 'en' 
                  ? 'Interactive charts and downloadable PDF reports for easy understanding'
                  : 'आसान समझ के लिए इंटरैक्टिव चार्ट और डाउनलोड योग्य PDF रिपोर्ट'
                }
              </p>
            </div>
          </motion.div>

          {/* Progress Steps */}
          {processing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              <ProgressSteps steps={steps} currentStep={currentStep} />
            </motion.div>
          )}

          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-2xl mx-auto"
          >
            <UploadBox
              onFileUpload={handleFileUpload}
              processing={processing}
              language={language}
            />
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <div className="medical-card max-w-4xl mx-auto">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {language === 'en' ? 'How It Works' : 'यह कैसे काम करता है'}
              </h2>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <h3 className="font-semibold text-medical-600 mb-2">
                    {language === 'en' ? 'Supported Formats' : 'समर्थित प्रारूप'}
                  </h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>• PDF documents</li>
                    <li>• PNG, JPEG images</li>
                    <li>• Scanned reports</li>
                    <li>• Lab result printouts</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-medical-600 mb-2">
                    {language === 'en' ? 'What We Analyze' : 'हम क्या विश्लेषण करते हैं'}
                  </h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Blood sugar levels</li>
                    <li>• Cholesterol panels</li>
                    <li>• Blood pressure readings</li>
                    <li>• Complete blood count</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>
                    {language === 'en' ? 'Disclaimer:' : 'अस्वीकरण:'}
                  </strong>{' '}
                  {language === 'en' 
                    ? 'This tool provides educational information only and should not replace professional medical advice. Always consult with your healthcare provider for medical decisions.'
                    : 'यह उपकरण केवल शैक्षिक जानकारी प्रदान करता है और पेशेवर चिकित्सा सलाह का स्थान नहीं ले सकता। चिकित्सा निर्णयों के लिए हमेशा अपने स्वास्थ्य सेवा प्रदाता से सलाह लें।'
                  }
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}