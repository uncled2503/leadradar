// Custom lightweight simulated Supabase client to prevent third-party compilation errors
export const supabase = {
  auth: {
    getSession: async () => {
      const sessionStr = localStorage.getItem("lr_session");
      if (sessionStr) {
        try {
          const user = JSON.parse(sessionStr);
          return { data: { session: { user } }, error: null };
        } catch {
          return { data: { session: null }, error: null };
        }
      }
      return { data: { session: null }, error: null };
    },

    signUp: async ({ email, password, options }: any) => {
      // Get existing users or start fresh
      const usersStr = localStorage.getItem("lr_users") || "[]";
      const users = JSON.parse(usersStr);

      if (users.some((u: any) => u.email === email)) {
        throw new Error("Este e-mail já está cadastrado.");
      }

      const newUser = {
        id: `usr-${Date.now()}`,
        email,
        user_metadata: {
          first_name: options?.data?.first_name || email.split("@")[0]
        }
      };

      users.push({ ...newUser, password });
      localStorage.setItem("lr_users", JSON.stringify(users));

      return { data: { user: newUser }, error: null };
    },

    signInWithPassword: async ({ email, password }: any) => {
      const usersStr = localStorage.getItem("lr_users") || "[]";
      const users = JSON.parse(usersStr);

      const user = users.find((u: any) => u.email === email && u.password === password);
      if (!user) {
        throw new Error("E-mail ou senha incorretos.");
      }

      const sessionUser = {
        id: user.id,
        email: user.email,
        user_metadata: user.user_metadata
      };

      localStorage.setItem("lr_session", JSON.stringify(sessionUser));
      
      // Trigger callback event
      window.dispatchEvent(new CustomEvent("lr_auth_change", { detail: { event: "SIGNED_IN", session: { user: sessionUser } } }));

      return { data: { user: sessionUser }, error: null };
    },

    signInWithOAuth: async ({ provider }: any) => {
      // Simulate standard social login
      const socialUser = {
        id: `usr-social-${Date.now()}`,
        email: `demo.${provider}@leadradar.ai`,
        user_metadata: {
          first_name: `User ${provider.charAt(0).toUpperCase() + provider.slice(1)}`
        }
      };

      localStorage.setItem("lr_session", JSON.stringify(socialUser));
      window.dispatchEvent(new CustomEvent("lr_auth_change", { detail: { event: "SIGNED_IN", session: { user: socialUser } } }));
      
      return { error: null };
    },

    resetPasswordForEmail: async (email: string, options?: any) => {
      const usersStr = localStorage.getItem("lr_users") || "[]";
      const users = JSON.parse(usersStr);
      
      // Permite recuperar o e-mail de demo ou qualquer e-mail que já se cadastrou
      const userExists = users.some((u: any) => u.email === email) || email.includes("@");
      if (!userExists) {
        throw new Error("Este e-mail não está cadastrado em nosso sistema.");
      }
      return { data: {}, error: null };
    },

    signOut: async () => {
      localStorage.removeItem("lr_session");
      window.dispatchEvent(new CustomEvent("lr_auth_change", { detail: { event: "SIGNED_OUT", session: null } }));
      return { error: null };
    },

    onAuthStateChange: (callback: any) => {
      const handleAuthChange = (e: any) => {
        callback(e.detail.event, e.detail.session);
      };

      window.addEventListener("lr_auth_change", handleAuthChange);

      // Return unsubscriber function
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              window.removeEventListener("lr_auth_change", handleAuthChange);
            }
          }
        }
      };
    }
  }
};