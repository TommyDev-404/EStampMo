import {
   Pressable,
   StyleSheet,
   Text,
   View,
 } from "react-native";
 import {
   ChevronRight,
   CircleHelp,
   FileQuestion,
   MessageCircle,
   ShieldCheck,
 } from "lucide-react-native";
 import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";
 import { theme } from "@/features/utils/theme";
 
 const faqs = [
   {
     question: "How do I complete a stamping activity?",
     answer:
       "Open your Activities section, select the required activity, and follow the available stamping instructions.",
   },
   {
     question: "Where can I view my stamping records?",
     answer:
       "Your completed stamping activities and attendance information can be viewed in the Stamp Records section.",
   },
   {
     question: "Why was my stamping not recorded?",
     answer:
       "Make sure you are using the correct account and that the activity is currently available. If the issue continues, contact your school administrator or SSG officer.",
   },
   {
     question: "How does facial recognition work?",
     answer:
       "Facial recognition is used to help verify your identity during supported stamping activities. Follow the on-screen instructions when verification is required.",
   },
 ];
 
 export default function HelpSupportScreen() {
   return (
     <FullScreenWrapper
       title="Help & Support"
       subtitle="Get assistance with eStampMo"
       horizontalPadding={16}
       paddingTop={16}
       paddingBottom={24}
       gap={16}
     >
       <View style={styles.hero}>
         <View style={styles.iconContainer}>
           <CircleHelp
             size={30}
             color="#FFFFFF"
             strokeWidth={2.2}
           />
         </View>
 
         <Text style={styles.heroTitle}>
           How can we help?
         </Text>
 
         <Text style={styles.heroDescription}>
           Find answers to common questions or get help
           with your eStampMo account and activities.
         </Text>
       </View>
 
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>
           Common Questions
         </Text>
 
         <View style={styles.faqContainer}>
           {faqs.map((faq) => (
             <Pressable
               key={faq.question}
               style={({ pressed }) => [
                 styles.faqCard,
                 pressed && styles.pressed,
               ]}
             >
               <View style={styles.faqIcon}>
                 <FileQuestion
                   size={17}
                   color={theme.primary}
                   strokeWidth={2.2}
                 />
               </View>
 
               <View style={styles.faqContent}>
                 <Text style={styles.faqQuestion}>
                   {faq.question}
                 </Text>
 
                 <Text style={styles.faqAnswer}>
                   {faq.answer}
                 </Text>
               </View>
 
               <ChevronRight
                 size={17}
                 color={theme.textMuted}
                 strokeWidth={2}
               />
             </Pressable>
           ))}
         </View>
       </View>
 
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>
           Need More Help?
         </Text>
 
         <View style={styles.supportCard}>
           <View style={styles.supportIcon}>
             <MessageCircle
               size={19}
               color={theme.primary}
               strokeWidth={2.2}
             />
           </View>
 
           <View style={styles.supportContent}>
             <Text style={styles.supportTitle}>
               Ask eStampMo Assistant
             </Text>
 
             <Text style={styles.supportDescription}>
               Get quick answers about stamping, activities,
               attendance records, and other eStampMo features.
             </Text>
           </View>
         </View>
 
         <View style={styles.supportCard}>
           <View style={styles.supportIcon}>
             <ShieldCheck
               size={19}
               color={theme.primary}
               strokeWidth={2.2}
             />
           </View>
 
           <View style={styles.supportContent}>
             <Text style={styles.supportTitle}>
               Contact Your School
             </Text>
 
             <Text style={styles.supportDescription}>
               For account issues, incorrect records, or
               concerns about your stamping activities,
               contact your school administrator or SSG officer.
             </Text>
           </View>
         </View>
       </View>
 
       <View style={styles.infoCard}>
         <Text style={styles.infoTitle}>
           Before contacting support
         </Text>
 
         <Text style={styles.infoText}>
           When reporting an issue, include a description of
           what happened and the activity involved. This can
           help your administrator resolve the problem faster.
         </Text>
       </View>
 
       <View style={styles.footer}>
         <Text style={styles.footerTitle}>
           eStampMo Support
         </Text>
 
         <Text style={styles.footerText}>
           Digital Stamping & Student Record System
         </Text>
 
         <Text style={styles.version}>
           Version 1.0.0
         </Text>
       </View>
     </FullScreenWrapper>
   );
 }
 
 const styles = StyleSheet.create({
   hero: {
     alignItems: "center",
     paddingHorizontal: 12,
     paddingTop: 8,
     paddingBottom: 8,
   },
   iconContainer: {
     width: 64,
     height: 64,
     alignItems: "center",
     justifyContent: "center",
     marginBottom: 13,
     borderRadius: 20,
     backgroundColor: theme.primary,
   },
   heroTitle: {
     fontSize: 21,
     fontWeight: "800",
     color: theme.text,
     letterSpacing: -0.5,
   },
   heroDescription: {
     maxWidth: 330,
     marginTop: 7,
     fontSize: 11,
     lineHeight: 17,
     fontWeight: "500",
     color: theme.textSub,
     textAlign: "center",
   },
   section: {
     gap: 9,
   },
   sectionTitle: {
     fontSize: 13,
     fontWeight: "800",
     color: theme.text,
     letterSpacing: -0.2,
   },
   faqContainer: {
     gap: 9,
   },
   faqCard: {
     flexDirection: "row",
     alignItems: "flex-start",
     padding: 13,
     borderRadius: 15,
     backgroundColor: theme.card,
     borderWidth: 1,
     borderColor: theme.border,
   },
   faqIcon: {
     width: 36,
     height: 36,
     alignItems: "center",
     justifyContent: "center",
     marginRight: 10,
     borderRadius: 10,
     backgroundColor: theme.primaryLight,
   },
   faqContent: {
     flex: 1,
     paddingRight: 6,
   },
   faqQuestion: {
     fontSize: 11.5,
     lineHeight: 16,
     fontWeight: "700",
     color: theme.text,
   },
   faqAnswer: {
     marginTop: 4,
     fontSize: 10,
     lineHeight: 15,
     fontWeight: "500",
     color: theme.textMuted,
   },
   supportCard: {
     flexDirection: "row",
     alignItems: "flex-start",
     padding: 14,
     borderRadius: 15,
     backgroundColor: theme.card,
     borderWidth: 1,
     borderColor: theme.border,
   },
   supportIcon: {
     width: 38,
     height: 38,
     alignItems: "center",
     justifyContent: "center",
     marginRight: 11,
     borderRadius: 11,
     backgroundColor: theme.primaryLight,
   },
   supportContent: {
     flex: 1,
   },
   supportTitle: {
     fontSize: 11.5,
     fontWeight: "700",
     color: theme.text,
   },
   supportDescription: {
     marginTop: 4,
     fontSize: 10.5,
     lineHeight: 16,
     fontWeight: "500",
     color: theme.textMuted,
   },
   infoCard: {
     padding: 14,
     borderRadius: 15,
     backgroundColor: theme.primaryLight,
     borderWidth: 1,
     borderColor: theme.borderAccent,
   },
   infoTitle: {
     fontSize: 11.5,
     fontWeight: "700",
     color: theme.text,
   },
   infoText: {
     marginTop: 4,
     fontSize: 10.5,
     lineHeight: 16,
     fontWeight: "500",
     color: theme.textSub,
   },
   footer: {
     alignItems: "center",
     paddingTop: 4,
     paddingBottom: 6,
   },
   footerTitle: {
     fontSize: 12,
     fontWeight: "800",
     color: theme.primary,
   },
   footerText: {
     marginTop: 3,
     fontSize: 9.5,
     fontWeight: "500",
     color: theme.textMuted,
     textAlign: "center",
   },
   version: {
     marginTop: 5,
     fontSize: 9,
     fontWeight: "500",
     color: theme.textMuted,
   },
   pressed: {
     opacity: 0.7,
   },
 });