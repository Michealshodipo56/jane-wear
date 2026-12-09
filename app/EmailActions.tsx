'use client';

import { useState } from 'react';

const recipient = 'Janetibukuk@gmail.com';

/**
 * A mailto link silently does nothing on devices without a registered mail
 * handler. Offer a browser-based Gmail compose link and copy fallback.
 * Nothing is claimed sent until the customer actually sends the email.
 */
export function EmailActions({subject='Jane Wears — Tailoring inquiry',body='Hello Jane Wears, I would like to discuss a clothing design.'}:{subject?:string;body?:string}){
  const [feedback,setFeedback]=useState('');
  const query=new URLSearchParams({view:'cm',fs:'1',to:recipient,su:subject,body});
  const gmailUrl='https://mail.google.com/mail/?'+query.toString();
  const mailtoUrl='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  async function copyAddress(){
    try{
      if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(recipient);
      setFeedback('Email copied. Paste it into your preferred email app.');
    }catch{
      setFeedback('Copy this email address manually: '+recipient);
    }
  }
  return <div className="email-actions">
    <a className="button" href={gmailUrl} target="_blank" rel="noopener noreferrer">Send Email (Gmail) ↗</a>
    <a className="text-link" href={mailtoUrl}>Use an email app ↗</a>
    <button type="button" className="text-link" onClick={copyAddress}>Copy email address</button>
    {feedback&&<p className="email-feedback" role="status">{feedback}</p>}
  </div>
}
