export interface PasswordRequirement {
   id: string;
   label: string;
   met: boolean;
 }
 
 export interface PasswordSecurityResult {
   score: number;
   strength: 'weak' | 'fair' | 'good' | 'strong';
   requirements: PasswordRequirement[];
   isSecure: boolean;
 }
 
 export function checkPasswordSecurity(
   password: string,
 ): PasswordSecurityResult {
   const requirements: PasswordRequirement[] = [
     {
       id: 'length',
       label: 'At least 8 characters',
       met: password.length >= 8,
     },
     {
       id: 'uppercase',
       label: 'At least one uppercase letter',
       met: /[A-Z]/.test(password),
     },
     {
       id: 'lowercase',
       label: 'At least one lowercase letter',
       met: /[a-z]/.test(password),
     },
     {
       id: 'number',
       label: 'At least one number',
       met: /\d/.test(password),
     },
     {
       id: 'special',
       label: 'At least one special character',
       met: /[^A-Za-z0-9]/.test(password),
     },
   ];
 
   const score = requirements.filter((requirement) => requirement.met).length;
 
   let strength: PasswordSecurityResult['strength'];
 
   if (score <= 1) {
     strength = 'weak';
   } else if (score === 2) {
     strength = 'fair';
   } else if (score === 3 || score === 4) {
     strength = 'good';
   } else {
     strength = 'strong';
   }
 
   return {
     score,
     strength,
     requirements,
     isSecure: score === requirements.length,
   };
 }