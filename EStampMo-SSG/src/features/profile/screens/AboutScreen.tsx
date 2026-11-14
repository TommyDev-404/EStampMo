import {
   StyleSheet,
   Text,
   View,
 } from "react-native";
 import { GraduationCap, ScanFace, ShieldCheck, Stamp } from "lucide-react-native";
 import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";
 import { theme } from "@/features/utils/theme";
 
 const features = [
   {
     icon: Stamp,
     title: "Digital Stamping",
     description:
       "Record and manage student participation in school activities through digital stamping.",
   },
   {
     icon: ScanFace,
     title: "Facial Recognition",
     description:
       "Use facial recognition to help verify student identity during stamping activities.",
   },
   {
     icon: ShieldCheck,
     title: "Secure Records",
     description:
       "Keep stamping and attendance records organized through centralized digital storage.",
   },
   {
     icon: GraduationCap,
     title: "Student Activities",
     description:
       "Stay informed about school events, activities, and required participation.",
   },
 ];
 
 export default function AboutScreen() {
   return (
     <FullScreenWrapper
       title="About eStampMo"
       subtitle="Digital stamping and student records"
       horizontalPadding={16}
       paddingTop={16}
       paddingBottom={24}
       gap={16}
     >
       <View style={styles.hero}>
         <View style={styles.logoContainer}>
           <Stamp
             size={34}
             color="#FFFFFF"
             strokeWidth={2.2}
           />
         </View>
 
         <Text style={styles.appName}>eStampMo</Text>
 
         <Text style={styles.tagline}>
           Digital Stamping with Facial Recognition
         </Text>
 
         <Text style={styles.description}>
           eStampMo is a digital student stamping and record
           management application designed to make school
           activities, attendance, and participation records
           easier to manage.
         </Text>
       </View>
 
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>What is eStampMo?</Text>
 
         <View style={styles.card}>
           <Text style={styles.cardText}>
             eStampMo provides a convenient way for students
             to participate in school activities while
             allowing stamping records to be digitally
             recorded and managed. The system helps reduce
             manual record keeping and makes student
             participation easier to monitor.
           </Text>
         </View>
       </View>
 
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>Key Features</Text>
 
         <View style={styles.features}>
           {features.map((feature) => {
             const Icon = feature.icon;
 
             return (
               <View
                 key={feature.title}
                 style={styles.featureCard}
               >
                 <View style={styles.featureIcon}>
                   <Icon
                     size={19}
                     color={theme.primary}
                     strokeWidth={2.2}
                   />
                 </View>
 
                 <View style={styles.featureContent}>
                   <Text style={styles.featureTitle}>
                     {feature.title}
                   </Text>
 
                   <Text style={styles.featureDescription}>
                     {feature.description}
                   </Text>
                 </View>
               </View>
             );
           })}
         </View>
       </View>
 
       <View style={styles.section}>
         <Text style={styles.sectionTitle}>Our Purpose</Text>
 
         <View style={styles.card}>
           <Text style={styles.cardText}>
             The project aims to improve the efficiency,
             accuracy, and convenience of student stamping
             and attendance management by replacing
             traditional manual processes with a centralized
             digital system.
           </Text>
         </View>
       </View>
 
       <View style={styles.footer}>
         <Text style={styles.footerName}>eStampMo</Text>
         <Text style={styles.footerText}>
           Digital Stamping & Student Record System
         </Text>
         <Text style={styles.version}>Version 1.0.0</Text>
       </View>
     </FullScreenWrapper>
   );
 }
 
 const styles = StyleSheet.create({
   hero: {
     alignItems: "center",
     paddingHorizontal: 12,
     paddingTop: 10,
     paddingBottom: 8,
   },
   logoContainer: {
     width: 72,
     height: 72,
     alignItems: "center",
     justifyContent: "center",
     marginBottom: 14,
     borderRadius: 22,
     backgroundColor: theme.primary,
   },
   appName: {
     fontSize: 26,
     fontWeight: "800",
     color: theme.text,
     letterSpacing: -0.8,
   },
   tagline: {
     marginTop: 5,
     fontSize: 11,
     fontWeight: "600",
     color: theme.primary,
     textAlign: "center",
   },
   description: {
     maxWidth: 340,
     marginTop: 12,
     fontSize: 12,
     lineHeight: 19,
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
   card: {
     padding: 15,
     borderRadius: 15,
     backgroundColor: theme.card,
     borderWidth: 1,
     borderColor: theme.border,
   },
   cardText: {
     fontSize: 11.5,
     lineHeight: 18,
     fontWeight: "500",
     color: theme.textSub,
   },
   features: {
     gap: 9,
   },
   featureCard: {
     flexDirection: "row",
     alignItems: "flex-start",
     padding: 13,
     borderRadius: 15,
     backgroundColor: theme.card,
     borderWidth: 1,
     borderColor: theme.border,
   },
   featureIcon: {
     width: 38,
     height: 38,
     alignItems: "center",
     justifyContent: "center",
     marginRight: 11,
     borderRadius: 11,
     backgroundColor: theme.primaryLight,
   },
   featureContent: {
     flex: 1,
   },
   featureTitle: {
     fontSize: 11.5,
     fontWeight: "700",
     color: theme.text,
   },
   featureDescription: {
     marginTop: 3,
     fontSize: 10.5,
     lineHeight: 16,
     fontWeight: "500",
     color: theme.textMuted,
   },
   footer: {
     alignItems: "center",
     paddingTop: 8,
     paddingBottom: 6,
   },
   footerName: {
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
 });