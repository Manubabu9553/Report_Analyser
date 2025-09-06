import React from 'react';

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 py-8 fade-in">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">About AI Health Module</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-indigo-700 mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            AI Health Module is dedicated to revolutionizing healthcare through artificial intelligence. 
            Our mission is to make advanced health analytics accessible to everyone, empowering individuals 
            to take control of their health through data-driven insights.
          </p>
          <p className="text-gray-700">
            We believe that by combining cutting-edge AI technology with medical expertise, we can help 
            detect potential health issues earlier, provide personalized recommendations, and ultimately 
            improve health outcomes for people worldwide.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-indigo-700 mb-4">Our Technology</h2>
          <p className="text-gray-700 mb-4">
            Our platform utilizes state-of-the-art machine learning algorithms and neural networks 
            trained on vast amounts of anonymized health data. This allows our system to identify 
            patterns and correlations that might not be immediately obvious to human analysts.
          </p>
          <p className="text-gray-700">
            We continuously refine our models to improve accuracy and expand the range of health 
            insights we can provide. All analysis is performed with the highest standards of data 
            security and privacy protection.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-indigo-700 mb-4">Privacy & Security</h2>
          <p className="text-gray-700 mb-4">
            We understand that health data is extremely sensitive. That's why we've built our platform 
            with privacy and security as fundamental principles. Your data is encrypted both in transit 
            and at rest, and we never share your personal information with third parties without your 
            explicit consent.
          </p>
          <p className="text-gray-700">
            Our analysis is performed locally whenever possible, and any data sent to our servers is 
            anonymized and used solely for the purpose of providing you with health insights. You 
            always retain ownership and control of your data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;