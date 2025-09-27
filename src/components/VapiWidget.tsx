import React from 'react';
import { VapiWidget } from '@vapi-ai/client-sdk-react';

const VapiPhoneWidget: React.FC = () => {
  const handleCallStart = () => {
    console.log('Voice call started');
  };
  
  const handleCallEnd = () => {
    console.log('Voice call ended');
  };
  
  const handleMessage = (message: any) => {
    console.log('Message received:', message);
  };
  
  const handleError = (error: Error) => {
    console.error('Widget error:', error);
    // Handle errors gracefully
    if (error.message.includes('microphone')) {
      alert('Please allow microphone access to use voice features.');
    } else if (error.message.includes('network')) {
      alert('Connection error. Please check your internet connection.');
    } else {
      console.error('Voice widget error:', error);
    }
  };

  return (
    <VapiWidget
      publicKey="0770b3cd-406d-4b60-8d61-6da8c079de81"
      assistantId="acbb9a0b-1215-4810-a38a-bfaab9384c3f"
      mode="voice"
      theme="light"
      position="bottom-left"
      size="compact"
      radius="large"
      baseColor="#ffffff"
      accentColor="#3B82F6"
      buttonBaseColor="#3B82F6"
      buttonAccentColor="#ffffff"
      mainLabel="Call Amarina"
      startButtonText="Start Call"
      endButtonText="End Call"
      emptyVoiceMessage="Click to start a voice conversation with our AI assistant"
      onCallStart={handleCallStart}
      onCallEnd={handleCallEnd}
      onMessage={handleMessage}
      onError={handleError}
    />
  );
};

export default VapiPhoneWidget;