const ContactComponent = {
  template: `
    <section id="contact" class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold mb-4">Skontaktuj się z nami</h2>
          <p class="text-lg text-gray-600">Jesteśmy gotowi pomóc w realizacji Twoich projektów</p>
        </div>
        <div class="max-w-2xl mx-auto">
          <form class="space-y-6" @submit.prevent="handleSubmit">
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  placeholder="Imię i nazwisko"
                  v-model.trim="form.fullName"
                  @blur="handleBlur('fullName')"
                  @input="handleInput('fullName')"
                  :class="inputClass('fullName')"
                />
                <p v-if="touched.fullName && errors.fullName" class="mt-1 text-sm text-red-600">{{ errors.fullName }}</p>
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  v-model.trim="form.email"
                  @blur="handleBlur('email')"
                  @input="handleInput('email')"
                  :class="inputClass('email')"
                />
                <p v-if="touched.email && errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
              </div>
            </div>
            <div>
              <input
                type="text"
                placeholder="Temat"
                v-model.trim="form.subject"
                @blur="handleBlur('subject')"
                @input="handleInput('subject')"
                :class="inputClass('subject')"
              />
              <p v-if="touched.subject && errors.subject" class="mt-1 text-sm text-red-600">{{ errors.subject }}</p>
            </div>
            <div>
              <textarea
                placeholder="Wiadomość"
                rows="5"
                v-model.trim="form.message"
                @blur="handleBlur('message')"
                @input="handleInput('message')"
                :class="inputClass('message')"
              ></textarea>
              <p v-if="touched.message && errors.message" class="mt-1 text-sm text-red-600">{{ errors.message }}</p>
            </div>
            <button
              type="submit"
              :disabled="!isFormReady"
              class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
            >
              Wyślij wiadomość
            </button>
            <p v-if="success" class="text-green-600 text-center">Dziękujemy! Twoja wiadomość została wysłana.</p>
          </form>
        </div>
      </div>
    </section>
  `,
  data() {
    return {
      form: {
        fullName: "",
        email: "",
        subject: "",
        message: "",
      },
      errors: {
        fullName: "",
        email: "",
        subject: "",
        message: "",
      },
      touched: {
        fullName: false,
        email: false,
        subject: false,
        message: false,
      },
      success: false,
    };
  },
  computed: {
    isFormReady() {
      const allFilled = Object.values(this.form).every(
        (value) => value.trim().length > 0
      );
      const noErrors = Object.values(this.errors).every((error) => !error);
      return allFilled && noErrors;
    },
  },
  methods: {
    inputClass(field) {
      return [
        "w-full p-3 border rounded-lg focus:outline-none",
        this.touched[field] && this.errors[field]
          ? "border-red-500 focus:border-red-500"
          : "border-gray-300 focus:border-blue-500",
      ];
    },
    handleBlur(field) {
      this.touched[field] = true;
      this.validateField(field);
    },
    handleInput(field) {
      if (this.touched[field]) {
        this.validateField(field);
      }
    },
    validateField(field) {
      const value = this.form[field].trim();
      let message = "";

      if (!value) {
        message = "To pole jest wymagane.";
      } else if (field === "email") {
        const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/;
        if (!emailRegex.test(value)) {
          message = "Podaj poprawny adres e-mail.";
        }
      } else if (field === "message" && value.length < 20) {
        message = "Wiadomość musi zawierać min. 20 znaków.";
      }

      this.errors[field] = message;
      return !message;
    },
    validateForm() {
      return Object.keys(this.form).every((field) => this.validateField(field));
    },
    handleSubmit() {
      this.touched = {
        fullName: true,
        email: true,
        subject: true,
        message: true,
      };

      if (!this.validateForm()) {
        this.success = false;
        return;
      }

      this.success = true;
      this.resetForm();
    },
    resetForm() {
      this.form = {
        fullName: "",
        email: "",
        subject: "",
        message: "",
      };
      this.errors = {
        fullName: "",
        email: "",
        subject: "",
        message: "",
      };
      this.touched = {
        fullName: false,
        email: false,
        subject: false,
        message: false,
      };
    },
  },
};
