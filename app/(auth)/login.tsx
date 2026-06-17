import AuthBackground from "@/components/AuthBackground";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { auth, db } from "../../lib/firebase";

type AuthTab = "signin" | "login";

export default function LoginScreen() {
  const [activeTab, setActiveTab] = useState<AuthTab>("signin");
  const [step, setStep] = useState(1);

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignUp() {
    setError("");
    if (step < 4) {
      setStep(step + 1);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        firstName: firstname,
        lastName: lastname,
        email,
        bio: "",
        createdAt: new Date(),
      });
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin() {
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
    } catch (error: any) {
      switch (error.code) {
        case "auth/invalid-credential":
          setError("Invalid email or password");
          break;
        case "auth/user-not-found":
          setError("No account found with this email");
          break;
        case "auth/wrong-password":
          setError("Wrong password");
          break;
        case "auth/invalid-email":
          setError("Invalid email address");
          break;
        case "auth/email-already-in-use":
          setError("An account with this email already exists");
          break;
        case "auth/weak-password":
          setError("Password must be at least 6 characters");
          break;
        case "auth/network-request-failed":
          setError("No internet connection");
          break;
        default:
          setError("Something went wrong. Please try again");
      }
    } finally {
      setLoading(false);
    }
  }

  function HandleTabChange(tab: AuthTab) {
    setActiveTab(tab);
    setStep(1);
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-bg"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <AuthBackground />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className="flex-1 px-6">
          {/* Signin/Login */}
          <View className="items-center pt-36 pb-10">
            <View className="flex-row bg-surface rounded-full p-1">
              <Pressable
                onPress={() => HandleTabChange("signin")}
                className={`px-8 py-3 rounded-full ${activeTab === "signin" ? "bg-rosa" : ""}`}
              >
                <Text
                  className={` ${activeTab === "signin" ? "text-text font-bold" : "text-text-muted"}`}
                >
                  Sign in
                </Text>
              </Pressable>
              <Pressable
                onPress={() => HandleTabChange("login")}
                className={`px-8 py-3 rounded-full ${activeTab === "login" ? "bg-rosa" : ""}`}
              >
                <Text
                  className={` ${activeTab === "login" ? "text-text font-bold" : "text-text-muted"}`}
                >
                  Log in
                </Text>
              </Pressable>
            </View>
          </View>

          {/*Input polja*/}
          <View className="mt-24">
            {activeTab === "signin" ? (
              <View className="gap-y-4">
                {step === 1 && (
                  <>
                    <FloatingInput
                      label="Firstname"
                      value={firstname}
                      onChange={setFirstname}
                    />
                    <FloatingInput
                      label="Lastname"
                      value={lastname}
                      onChange={setLastname}
                    />
                  </>
                )}
                {step === 2 && (
                  <FloatingInput
                    label="Email address"
                    value={email}
                    onChange={setEmail}
                    keyboardType="email-address"
                  />
                )}
                {step === 3 && (
                  <FloatingInput
                    label="Password"
                    value={password}
                    onChange={setPassword}
                    secure
                  />
                )}
                {step === 4 && (
                  <FloatingInput
                    label="Confirm password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    secure
                  />
                )}
              </View>
            ) : (
              <View className="gap-y-4">
                <FloatingInput
                  label="Email address"
                  value={loginEmail}
                  onChange={setLoginEmail}
                  keyboardType="email-address"
                />
                <FloatingInput
                  label="Password"
                  value={loginPassword}
                  onChange={setLoginPassword}
                  secure
                />
              </View>
            )}
          </View>

          {/*Continue dugme */}
          <View className="mt-8">
            <Pressable
              className="bg-surface2 rounded-full py-4 items-center"
              onPress={activeTab === "login" ? handleLogin : handleSignUp}
            >
              <Text className="text-text-muted text-lg font-semibold">
                {loading ? "Please wait..." : "Continue"}
              </Text>
            </Pressable>
            {error ? (
              <View className="mt-3 px-4 py-3 bg-rosa-dark/30 rounded-2xl">
                <Text className="text-rosa-light font-bold text-sm">
                  {error}
                </Text>
              </View>
            ) : null}
          </View>

          {/*or*/}
          <View className="flex-row items-center my-10 px-2">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-text-hint text-sm mx-4 uppercase">or</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          {/*Social Buttons*/}
          <View className="gap-4 pb-10">
            <Pressable className="bg-text rounded-2xl py-4 items-center flex-row justify-center gap-2">
              <Text className="text-bg font-bold text-base">
                Continue with Apple
              </Text>
            </Pressable>

            <Pressable className="bg-bg border border-border rounded-2xl py-4 items-center flex-row justify-center gap-2">
              <Text className="text-text font-bold text-base">
                G Continue with Google
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function FloatingInput({ label, value, onChange, secure, keyboardType }: any) {
  return (
    <View className="w-full relative mt-3">
      {/* Labela na liniji */}
      <View className="absolute -top-2.5 left-7 z-10 bg-bg px-1">
        <Text className="text-text-muted text-sm tracking-widest">{label}</Text>
      </View>

      {/* Input polje */}
      <View className="w-full border border-border rounded-full px-6 py-4 bg-transparent">
        <TextInput
          value={value}
          onChangeText={onChange}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          autoCapitalize="none"
          placeholderTextColor="#5E5B6A"
          className="text-text text-base font-medium p-0"
        />
      </View>
    </View>
  );
}
