import React from "react";
import { View, Text, Image, TouchableOpacity, SafeAreaView } from "react-native";
import { Link } from "expo-router";

const WelcomeScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row justify-center items-center mt-10">
        <Image
          source={require("../../assets/images/one.jpg")}
          className="w-36 h-72 rounded-3xl -rotate-6"
        />
        <View className="ml-4 space-y-4">
          <Image
            source={require("../../assets/images/two.jpg")}
            className="w-24 h-48 rounded-full rotate-6"
          />
          <Image
            source={require("../../assets/images/three.jpg")}
            className="w-24 h-48 rounded-full"
          />
        </View>
      </View>

      <View className="flex-1 justify-end items-center px-5 pb-10">
        <Text className="text-4xl font-bold text-center mb-2">
          The <Text className="text-amber-950">Fashion App</Text>{" "}
          That Makes You Look Your Best
        </Text>

        <Text className="text-base text-center mb-5 text-gray-600">
          Unleash your inner style icon with curated fashion looks, personalized
          just for you.
        </Text>

        <Link href="/auth/signup" asChild>
          <TouchableOpacity className="bg-amber-950 py-3 px-24 rounded-full mb-4">
            <Text className="text-white text-lg font-bold">
              Let's Get Started
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/auth/login" asChild>
          <TouchableOpacity>
            <Text className="text-black text-base">
              Already have an account?{" "}
              <Text className="text-amber-950 underline">Sign in</Text>
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;
