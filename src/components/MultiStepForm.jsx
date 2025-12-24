import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, User, Briefcase, CreditCard, CheckCircle } from 'lucide-react';

export default function MultiStepForm() {
  // STEP MANAGEMENT
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  // FORM DATA - Single state object for all form fields
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Step 2: Address
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    // Step 3: Professional Info
    company: '',
    position: '',
    experience: '',
    salary: '',
    // Step 4: Payment (mock)
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  // VALIDATION ERRORS
  const [errors, setErrors] = useState({});

  // UPDATE FORM DATA - Reusable handler
  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // VALIDATION FUNCTIONS
  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    const phoneRegex = /^\d{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    
    return newErrors;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    
    const zipRegex = /^\d{5}$/;
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required';
    } else if (!zipRegex.test(formData.zipCode)) {
      newErrors.zipCode = 'ZIP must be 5 digits';
    }
    
    return newErrors;
  };

  const validateStep3 = () => {
    const newErrors = {};
    
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.position.trim()) newErrors.position = 'Position is required';
    if (!formData.experience) newErrors.experience = 'Experience is required';
    if (!formData.salary.trim()) newErrors.salary = 'Expected salary is required';
    
    return newErrors;
  };

  const validateStep4 = () => {
    const newErrors = {};
    
    const cardRegex = /^\d{16}$/;
    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = 'Card number is required';
    } else if (!cardRegex.test(formData.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Card must be 16 digits';
    }
    
    if (!formData.cardName.trim()) newErrors.cardName = 'Cardholder name is required';
    
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!formData.expiryDate.trim()) {
      newErrors.expiryDate = 'Expiry date is required';
    } else if (!expiryRegex.test(formData.expiryDate)) {
      newErrors.expiryDate = 'Format: MM/YY';
    }
    
    const cvvRegex = /^\d{3,4}$/;
    if (!formData.cvv.trim()) {
      newErrors.cvv = 'CVV is required';
    } else if (!cvvRegex.test(formData.cvv)) {
      newErrors.cvv = 'CVV must be 3-4 digits';
    }
    
    return newErrors;
  };

  // NAVIGATION HANDLERS
  const handleNext = () => {
    let stepErrors = {};
    
    if (currentStep === 1) stepErrors = validateStep1();
    if (currentStep === 2) stepErrors = validateStep2();
    if (currentStep === 3) stepErrors = validateStep3();
    if (currentStep === 4) stepErrors = validateStep4();
    
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handleSubmit = () => {
    const stepErrors = validateStep4();
    
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    
    // In real app, send data to backend
    console.log('Form submitted:', formData);
    setCurrentStep(5); // Success page
  };

  // STEP CONFIGURATION
  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Address', icon: Check },
    { number: 3, title: 'Professional', icon: Briefcase },
    { number: 4, title: 'Payment', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* PROGRESS INDICATOR */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = currentStep > step.number;
              const isCurrent = currentStep === step.number;
              
              return (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition ${
                        isCompleted
                          ? 'bg-green-500 text-white'
                          : isCurrent
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {isCompleted ? <Check size={24} /> : <Icon size={24} />}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        isCurrent ? 'text-blue-600' : 'text-gray-600'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-4 transition ${
                        currentStep > step.number ? 'bg-green-500' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* FORM CONTENT */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {currentStep === 1 && (
            <Step1
              formData={formData}
              errors={errors}
              updateFormData={updateFormData}
            />
          )}
          
          {currentStep === 2 && (
            <Step2
              formData={formData}
              errors={errors}
              updateFormData={updateFormData}
            />
          )}
          
          {currentStep === 3 && (
            <Step3
              formData={formData}
              errors={errors}
              updateFormData={updateFormData}
            />
          )}
          
          {currentStep === 4 && (
            <Step4
              formData={formData}
              errors={errors}
              updateFormData={updateFormData}
            />
          )}
          
          {currentStep === 5 && <SuccessPage formData={formData} />}

          {/* NAVIGATION BUTTONS */}
          {currentStep < 5 && (
            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center gap-2 px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed rounded-lg font-semibold transition"
              >
                <ChevronLeft size={20} />
                Previous
              </button>
              
              {currentStep < totalSteps ? (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition ml-auto"
                >
                  Next
                  <ChevronRight size={20} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition ml-auto"
                >
                  Submit
                  <Check size={20} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// STEP 1: Personal Information
function Step1({ formData, errors, updateFormData }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>
      
      <div className="grid grid-cols-2 gap-6">
        <InputField
          label="First Name"
          value={formData.firstName}
          onChange={(e) => updateFormData('firstName', e.target.value)}
          error={errors.firstName}
          placeholder="Vikranth"
        />
        
        <InputField
          label="Last Name"
          value={formData.lastName}
          onChange={(e) => updateFormData('lastName', e.target.value)}
          error={errors.lastName}
          placeholder="Bolleddula"
        />
        
        <InputField
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => updateFormData('email', e.target.value)}
          error={errors.email}
          placeholder="vikranthbolleddula@gmail.com"
          className="col-span-2"
        />
        
        <InputField
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => updateFormData('phone', e.target.value)}
          error={errors.phone}
          placeholder="9876543210"
          className="col-span-2"
        />
      </div>
    </div>
  );
}

// STEP 2: Address
function Step2({ formData, errors, updateFormData }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Address Details</h2>
      
      <div className="space-y-6">
        <InputField
          label="Street Address"
          value={formData.address}
          onChange={(e) => updateFormData('address', e.target.value)}
          error={errors.address}
          placeholder="Street Number 19"
        />
        
        <div className="grid grid-cols-2 gap-6">
          <InputField
            label="City"
            value={formData.city}
            onChange={(e) => updateFormData('city', e.target.value)}
            error={errors.city}
            placeholder="Secunderabad"
          />
          
          <InputField
            label="State"
            value={formData.state}
            onChange={(e) => updateFormData('state', e.target.value)}
            error={errors.state}
            placeholder="Telangana"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <InputField
            label="ZIP Code"
            value={formData.zipCode}
            onChange={(e) => updateFormData('zipCode', e.target.value)}
            error={errors.zipCode}
            placeholder="500080"
          />
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Country
            </label>
            <select
              value={formData.country}
              onChange={(e) => updateFormData('country', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="In">India</option>
              <option value="UK">United Kingdom</option>
              <option value="CA">Canada</option>
              <option value="AU">Australia</option>
              <option value="USA">United States</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

// STEP 3: Professional Info
function Step3({ formData, errors, updateFormData }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Professional Information</h2>
      
      <div className="space-y-6">
        <InputField
          label="Company Name"
          value={formData.company}
          onChange={(e) => updateFormData('company', e.target.value)}
          error={errors.company}
          placeholder="Tech Corp"
        />
        
        <InputField
          label="Position"
          value={formData.position}
          onChange={(e) => updateFormData('position', e.target.value)}
          error={errors.position}
          placeholder="Junior Developer"
        />
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Years of Experience
          </label>
          <select
            value={formData.experience}
            onChange={(e) => updateFormData('experience', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.experience ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select...</option>
            <option value="0-1">0-1 years</option>
            <option value="1-3">1-3 years</option>
            <option value="3-5">3-5 years</option>
            <option value="5-10">5-10 years</option>
            <option value="10+">10+ years</option>
          </select>
          {errors.experience && (
            <p className="mt-2 text-sm text-red-500">{errors.experience}</p>
          )}
        </div>
        
        <InputField
          label="Expected Salary (rupees)"
          type="number"
          value={formData.salary}
          onChange={(e) => updateFormData('salary', e.target.value)}
          error={errors.salary}
          placeholder="350000"
        />
      </div>
    </div>
  );
}

// STEP 4: Payment
function Step4({ formData, errors, updateFormData }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Information</h2>
      <p className="text-gray-600 mb-6">This is a demo - no real payment will be processed</p>
      
      <div className="space-y-6">
        <InputField
          label="Card Number"
          value={formData.cardNumber}
          onChange={(e) => updateFormData('cardNumber', e.target.value.replace(/\D/g, ''))}
          error={errors.cardNumber}
          placeholder="7799 4433 1122 0666"
          maxLength={16}
        />
        
        <InputField
          label="Cardholder Name"
          value={formData.cardName}
          onChange={(e) => updateFormData('cardName', e.target.value)}
          error={errors.cardName}
          placeholder="Vikranth Bolleddula"
        />
        
        <div className="grid grid-cols-2 gap-6">
          <InputField
            label="Expiry Date (MM/YY)"
            value={formData.expiryDate}
            onChange={(e) => updateFormData('expiryDate', e.target.value)}
            error={errors.expiryDate}
            placeholder="12/27"
            maxLength={5}
          />
          
          <InputField
            label="CVV"
            type="password"
            value={formData.cvv}
            onChange={(e) => updateFormData('cvv', e.target.value.replace(/\D/g, ''))}
            error={errors.cvv}
            placeholder="666"
            maxLength={4}
          />
        </div>
      </div>
    </div>
  );
}

// SUCCESS PAGE
function SuccessPage({ formData }) {
  return (
    <div className="text-center py-8">
      <CheckCircle className="text-green-500 mx-auto mb-6" size={80} />
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Registration Successful!</h2>
      <p className="text-gray-600 mb-8">
        Thank you, {formData.firstName} {formData.lastName}. Your application has been submitted.
      </p>
      
      <div className="bg-gray-50 rounded-lg p-6 text-left max-w-md mx-auto">
        <h3 className="font-semibold text-gray-800 mb-4">Summary:</h3>
        <div className="space-y-2 text-sm">
          <p><span className="font-medium">Email:</span> {formData.email}</p>
          <p><span className="font-medium">Company:</span> {formData.company}</p>
          <p><span className="font-medium">Position:</span> {formData.position}</p>
          <p><span className="font-medium">Location:</span> {formData.city}, {formData.state}</p>
        </div>
      </div>
    </div>
  );
}

// REUSABLE INPUT COMPONENT
function InputField({ label, error, className = '', ...props }) {
  return (
    <div className={className}>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      <input
        {...props}
        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}