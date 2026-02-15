"use client";

import { BorderBelow } from "@/components/border-below";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Globe, Instagram, Mail, User } from "lucide-react";
import { useState } from "react";

const Page = () => {
  const [activeTab, setActiveTab] = useState<
    "user" | "globe" | "mail" | "instagram" | null
  >(null);

  return (
    <div className="flex gap-16 flex-col items-center w-full justify-center min-h-screen bg-white">
      <div className="text-4xl font-light text-black flex items-center transition-colors">
        {/* Email Wrapper */}
        <BorderBelow
          title="Email"
          showBorder={activeTab === "mail"}
          borderColor="border-orange-500"
          className={cn(
            " hover:-ttranslate-y-2 transition-all",
            activeTab === "mail" && "text-orange-500 font-bold",
          )}
          onMouseEnter={() => setActiveTab("mail")}
          onMouseLeave={() => setActiveTab(null)}
        >
          <div className="flex items-center">
            {/* Name */}
            <BorderBelow
              title="Name"
              showBorder={activeTab === "user"}
              borderColor="border-orange-500"
              onMouseEnter={(e) => {
                e.stopPropagation();
                setActiveTab("user");
              }}
              onMouseLeave={(e) => {
                e.stopPropagation();
                setActiveTab("mail");
              }}
            >
              <span
                className={cn(
                  "font-bold transition-colors",
                  activeTab === "user" && "text-orange-500",
                )}
              >
                abubakar
              </span>
            </BorderBelow>
            <span className="opacity-50">@</span>
            {/* Website */}
            <BorderBelow
              title="Website"
              showBorder={activeTab === "globe"}
              borderColor="border-orange-500"
              className={cn(
                "font-bold transition-colors flex items-center",
                activeTab === "globe" && "text-orange-500",
              )}
              onMouseEnter={(e) => {
                e.stopPropagation();
                setActiveTab("globe");
              }}
              onMouseLeave={(e) => {
                e.stopPropagation();
                setActiveTab(null);
              }}
            >
              <BorderBelow
                title="Instagram"
                showBorder={activeTab === "instagram"}
                borderColor="border-orange-500"
                className={cn(
                  "transition-colors font-bold",
                  activeTab === "instagram" && "text-orange-500",
                )}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setActiveTab("instagram");
                }}
                onMouseLeave={(e) => {
                  e.stopPropagation();
                  setActiveTab(null);
                }}
              >
                <span>s00laiman</span>
              </BorderBelow>

              <span>.dev</span>
            </BorderBelow>
          </div>
        </BorderBelow>
      </div>

      <div className="flex mt-10 items-center gap-6">
        <div
          onMouseEnter={() => setActiveTab("user")}
          onMouseLeave={() => setActiveTab(null)}
          className="hover:-translate-y-2 transition-all p-2"
        >
          <User className="size-5 text-gray-500" />
        </div>
        <div
          onMouseEnter={() => setActiveTab("globe")}
          onMouseLeave={() => setActiveTab(null)}
          className="hover:-translate-y-2 transition-all p-2"
        >
          <Globe className="size-5 text-gray-500" />
        </div>
        <div
          onMouseEnter={() => setActiveTab("mail")}
          onMouseLeave={() => setActiveTab(null)}
          className="hover:-translate-y-2 transition-all p-2"
        >
          <Mail className="size-5 text-gray-500" />
        </div>
        <div
          onMouseEnter={() => setActiveTab("instagram")}
          onMouseLeave={() => setActiveTab(null)}
          className="hover:-translate-y-2 transition-all p-2"
        >
          <Instagram className="size-5 text-gray-500" />
        </div>
      </div>
    </div>
  );
};

export default Page;
