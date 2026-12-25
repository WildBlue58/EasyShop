<template>
  <view class="login-page">
    <view class="login-shell">
      <view class="brand-panel">
        <view class="brand-top">
          <view class="brand-lockup">
            <text class="brand-mark">E</text>
            <view class="brand-copy">
              <text class="brand-name">EasyShop</text>
              <text class="brand-note">CURATED DAILY MARKET</text>
            </view>
          </view>
          <text class="brand-chip">每日精选上新</text>
        </view>

        <view class="brand-story">
          <text class="brand-title">把喜欢的日常，</text>
          <text class="brand-title brand-title-accent">一次买齐。</text>
          <text class="brand-desc">
            从灵感发现到安心送达，把购物车里的小事，做成值得期待的日常。
          </text>
        </view>

        <view class="shop-scene">
          <image
            class="shop-photo"
            src="/static/market/market-pay.jpg"
            mode="aspectFill"
            aria-label="EasyShop 门店收银场景"
          />
          <view class="scene-caption">
            <view>
              <text class="scene-label">今日精选</text>
              <text class="scene-text">门店同款好物，一键到家</text>
            </view>
            <text class="scene-tag">30 天无忧退换</text>
          </view>
        </view>

        <view class="category-row" aria-label="商品分类">
          <text v-for="item in categories" :key="item" class="category-chip">
            {{ item }}
          </text>
        </view>
      </view>

      <view class="form-panel">
        <view class="form-head">
          <text class="form-title">欢迎回来</text>
          <text class="form-subtitle">登录后继续查看购物车、订单与收藏。</text>
        </view>

        <view class="form-body">
          <view class="field-group" :class="{ focused: usernameFocused }">
            <text class="field-label">账号</text>
            <input
              id="login-username"
              name="username"
              type="text"
              class="field-input"
              placeholder="用户名或手机号"
              autocomplete="username"
              aria-label="账号"
              v-model="formData.username"
              @focus="handleFocus('username')"
              @blur="handleBlur('username')"
              @confirm="handleLogin"
            />
          </view>

          <view class="field-group" :class="{ focused: passwordFocused }">
            <view class="field-label-row">
              <text class="field-label">密码</text>
              <view class="field-actions">
                <text
                  class="toggle-password"
                  role="button"
                  tabindex="0"
                  @click="showPassword = !showPassword"
                  @keydown.enter.prevent="showPassword = !showPassword"
                  @keydown.space.prevent="showPassword = !showPassword"
                >
                  {{ showPassword ? "隐藏密码" : "显示密码" }}
                </text>
                <text
                  class="forgot-link"
                  role="button"
                  tabindex="0"
                  @click="handleForgotPassword"
                  @keydown.enter.prevent="handleForgotPassword"
                  @keydown.space.prevent="handleForgotPassword"
                >
                  忘记密码？
                </text>
              </view>
            </view>
            <input
              id="login-password"
              name="password"
              :type="showPassword ? 'text' : 'password'"
              class="field-input"
              placeholder="请输入密码"
              autocomplete="current-password"
              aria-label="密码"
              v-model="formData.password"
              @focus="handleFocus('password')"
              @blur="handleBlur('password')"
              @confirm="handleLogin"
            />
          </view>

          <view v-if="formError" class="form-error" role="alert">
            <text>{{ formError }}</text>
          </view>

          <button
            class="login-btn"
            :class="{ loading: isLoading }"
            :disabled="isLoading"
            :aria-busy="isLoading"
            role="button"
            tabindex="0"
            @click="handleLogin"
            @keydown.enter.prevent="handleLogin"
            @keydown.space.prevent="handleLogin"
          >
            <text>{{ isLoading ? "正在登录..." : "登录账户" }}</text>
          </button>

          <view class="divider-row">
            <view class="divider-line"></view>
            <text class="divider-text">还没有账户</text>
            <view class="divider-line"></view>
          </view>

          <button
            class="register-btn"
            role="button"
            tabindex="0"
            @click="goToRegister"
            @keydown.enter.prevent="goToRegister"
            @keydown.space.prevent="goToRegister"
          >
            <text>创建新账户</text>
          </button>

          <view class="demo-box">
            <view class="demo-copy">
              <text class="demo-label">演示账号</text>
              <text class="demo-value">admin / 123456</text>
            </view>
            <button
              class="fill-demo"
              role="button"
              tabindex="0"
              @click="fillDemo"
              @keydown.enter.prevent="fillDemo"
              @keydown.space.prevent="fillDemo"
            >
              <text>填入</text>
            </button>
          </view>
        </view>

        <text class="legal-copy">
          登录即表示你同意服务条款与隐私政策
        </text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from "vue";
import { isLoggedIn, login, saveLoginState } from "@/api/auth";

const categories = ["数码", "家居", "服饰", "个护", "食品"];

const formData = reactive({
  username: "",
  password: "",
});

const usernameFocused = ref(false);
const passwordFocused = ref(false);
const isLoading = ref(false);
const formError = ref("");
const showPassword = ref(false);

watch(
  () => [formData.username, formData.password],
  () => {
    if (formError.value) formError.value = "";
  }
);

onMounted(() => {
  if (isLoggedIn()) {
    uni.switchTab({
      url: "/pages/index/index",
    });
  }
});

const handleFocus = (field: "username" | "password") => {
  if (field === "username") {
    usernameFocused.value = true;
  } else {
    passwordFocused.value = true;
  }
};

const handleBlur = (field: "username" | "password") => {
  if (field === "username") {
    usernameFocused.value = false;
  } else {
    passwordFocused.value = false;
  }
};

const fillDemo = () => {
  formData.username = "admin";
  formData.password = "123456";
  formError.value = "";
};

const handleLogin = async () => {
  formError.value = "";
  if (!formData.username || !formData.password) {
    formError.value = "请填写完整的账号和密码。";
    uni.showToast({
      title: "请填写完整的登录信息",
      icon: "none",
      duration: 2000,
    });
    return;
  }

  isLoading.value = true;

  try {
    const response = await login({
      username: formData.username,
      password: formData.password,
    });

    saveLoginState(response);
    uni.showToast({
      title: "登录成功",
      icon: "success",
      duration: 2000,
    });

    formData.username = "";
    formData.password = "";

    setTimeout(() => {
      uni.switchTab({
        url: "/pages/index/index",
      });
    }, 2000);
  } catch (error: any) {
    formError.value = error.message || "登录失败，请检查账号和密码。";
    uni.showToast({
      title: error.message || "登录失败，请重试",
      icon: "none",
      duration: 2000,
    });
  } finally {
    isLoading.value = false;
  }
};

const handleForgotPassword = () => {
  uni.showToast({
    title: "忘记密码功能开发中...",
    icon: "none",
    duration: 2000,
  });
};

const goToRegister = () => {
  uni.navigateTo({
    url: "/pages/register/register",
  });
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  padding: clamp(18px, 4vw, 56px);
  background:
    linear-gradient(180deg, rgba(255, 250, 241, 0.7), transparent 42%),
    #f1e8da;
  color: #19251f;
  box-sizing: border-box;
}

.login-shell {
  width: min(1180px, 100%);
  min-height: 720px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(360px, 0.88fr);
  overflow: hidden;
  border: 1px solid rgba(25, 37, 31, 0.14);
  border-radius: 24px;
  background: #fffaf1;
  box-shadow: 0 28px 80px rgba(25, 37, 31, 0.14);
}

.brand-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 26px;
  padding: clamp(26px, 4vw, 48px);
  overflow: hidden;
  background: #17231d;
  color: #f7eedf;
}

.brand-panel::after {
  content: "";
  position: absolute;
  right: -140px;
  bottom: -150px;
  width: 430px;
  height: 430px;
  border: 1px solid rgba(240, 110, 55, 0.35);
  border-radius: 50%;
  pointer-events: none;
}

.brand-top,
.brand-lockup,
.scene-caption,
.field-label-row,
.demo-box {
  display: flex;
  align-items: center;
}

.brand-top {
  position: relative;
  z-index: 1;
  justify-content: space-between;
  gap: 18px;
}

.brand-lockup {
  gap: 12px;
}

.brand-mark {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(247, 238, 223, 0.44);
  border-radius: 12px 12px 12px 3px;
  background: #ee6b3d;
  color: #17231d;
  font-family: "DM Serif Display", "Iowan Old Style", serif;
  font-size: 24px;
  font-weight: 700;
}

.brand-copy {
  display: flex;
  flex-direction: column;
}

.brand-name {
  color: #fff8ed;
  font-family: "DM Serif Display", "Iowan Old Style", serif;
  font-size: 22px;
  line-height: 1;
}

.brand-note {
  margin-top: 5px;
  color: rgba(247, 238, 223, 0.62);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.brand-chip {
  padding: 7px 10px;
  border: 1px solid rgba(247, 238, 223, 0.22);
  border-radius: 999px;
  color: rgba(247, 238, 223, 0.86);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}

.brand-story {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  margin-top: 24px;
}

.brand-title {
  color: #fff8ed;
  font-family: "Songti SC", "STSong", "Noto Serif SC", serif;
  font-size: clamp(36px, 4.1vw, 64px);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.brand-title-accent {
  color: #f5b24d;
}

.brand-desc {
  max-width: 430px;
  margin-top: 18px;
  color: rgba(247, 238, 223, 0.7);
  font-size: 14px;
  line-height: 1.8;
}

.shop-scene {
  position: relative;
  z-index: 1;
  min-height: 268px;
  margin-top: auto;
  overflow: hidden;
  border-radius: 16px;
  background: #293b31;
}

.shop-photo {
  width: 100%;
  height: 100%;
  min-height: 268px;
  display: block;
  object-fit: cover;
}

.scene-caption {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid rgba(25, 37, 31, 0.12);
  border-radius: 12px;
  background: #fffaf1;
  color: #19251f;
}

.scene-caption > view {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.scene-label,
.demo-label {
  color: #6a6257;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.scene-text {
  font-size: 13px;
  font-weight: 700;
}

.scene-tag {
  padding: 6px 9px;
  border-radius: 999px;
  background: #f4e8d5;
  color: #8b451f;
  font-size: 11px;
  font-weight: 800;
  white-space: nowrap;
}

.category-row {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.category-chip {
  padding: 6px 10px;
  border: 1px solid rgba(247, 238, 223, 0.2);
  border-radius: 999px;
  color: rgba(247, 238, 223, 0.75);
  font-size: 11px;
}

.form-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(26px, 5vw, 68px);
  background: #fffaf1;
}

.form-head {
  display: flex;
  flex-direction: column;
  margin-bottom: 28px;
}

.form-title {
  color: #19251f;
  font-family: "Songti SC", "STSong", "Noto Serif SC", serif;
  font-size: clamp(34px, 3.5vw, 52px);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.form-subtitle {
  max-width: 360px;
  margin-top: 10px;
  color: #6a6257;
  font-size: 14px;
  line-height: 1.7;
}

.form-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.field-label {
  color: #26362d;
  font-size: 12px;
  font-weight: 800;
}

.field-label-row {
  justify-content: space-between;
  gap: 12px;
}

.field-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toggle-password,
.forgot-link {
  color: #b54d27;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.toggle-password {
  color: #6a6257;
}

.field-input {
  width: 100%;
  height: 52px;
  padding: 0 14px;
  border: 1px solid #d7cdbd;
  border-radius: 12px;
  background: #fffdf8;
  color: #19251f;
  font-size: 15px;
  box-sizing: border-box;
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

.field-input::placeholder {
  color: #8b8274;
}

.field-group.focused .field-input {
  border-color: #d15c2e;
  box-shadow: 0 0 0 3px rgba(209, 92, 46, 0.16);
}

.form-error {
  padding: 10px 12px;
  border: 1px solid #e7b7a4;
  border-radius: 12px;
  background: #fff0ea;
  color: #8d3517;
  font-size: 12px;
  line-height: 1.5;
}

.login-btn,
.register-btn,
.fill-demo {
  cursor: pointer;
}

.login-btn {
  width: 100%;
  height: 54px;
  margin-top: 4px;
  border: 0;
  border-radius: 12px;
  background: #19251f;
  color: #fffaf1;
  font-size: 15px;
  font-weight: 800;
  box-shadow: 0 14px 28px rgba(25, 37, 31, 0.18);
  transition: background 160ms ease, transform 160ms ease;
}

.login-btn:hover:not(:disabled) {
  background: #2b4437;
  transform: translateY(-1px);
}

.login-btn.loading,
.login-btn:disabled {
  opacity: 0.64;
  cursor: wait;
}

.divider-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 2px 0;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: #e2d8c8;
}

.divider-text {
  color: #837b6e;
  font-size: 11px;
  white-space: nowrap;
}

.register-btn {
  width: 100%;
  height: 50px;
  border: 1px solid #ccbfae;
  border-radius: 12px;
  background: transparent;
  color: #19251f;
  font-size: 14px;
  font-weight: 800;
}

.register-btn:hover {
  border-color: #19251f;
  background: #f4ecdf;
}

.demo-box {
  justify-content: space-between;
  gap: 12px;
  margin-top: 2px;
  padding: 11px 12px;
  border: 1px solid #e6d7c1;
  border-radius: 12px;
  background: #f7eedf;
}

.demo-copy {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.demo-value {
  color: #19251f;
  font-family: "JetBrains Mono", "Cascadia Code", monospace;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.fill-demo {
  min-width: 58px;
  height: 34px;
  border: 1px solid #cfbda4;
  border-radius: 10px;
  background: #fffaf1;
  color: #8b451f;
  font-size: 12px;
  font-weight: 800;
}

.fill-demo:hover {
  border-color: #c9764e;
}

.legal-copy {
  margin-top: 22px;
  color: #837b6e;
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
}

.login-page button:focus-visible,
.login-page input:focus-visible,
.login-page text:focus-visible {
  outline: 3px solid #d15c2e;
  outline-offset: 3px;
}

@media (max-width: 900px) {
  .login-page {
    padding: 16px;
  }

  .login-shell {
    grid-template-columns: 1fr;
    min-height: auto;
    border-radius: 20px;
  }

  .brand-panel {
    gap: 18px;
    padding: 24px;
  }

  .brand-story {
    margin-top: 4px;
  }

  .brand-title {
    font-size: clamp(32px, 8vw, 48px);
  }

  .brand-desc {
    margin-top: 10px;
    font-size: 13px;
  }

  .shop-scene,
  .shop-photo {
    min-height: 180px;
  }

  .form-panel {
    padding: 28px 24px 24px;
  }

  .form-title {
    font-size: clamp(32px, 8vw, 44px);
  }
}

@media (max-width: 520px) {
  .login-page {
    padding: 10px;
  }

  .brand-panel {
    padding: 20px 18px;
  }

  .brand-chip,
  .category-row {
    display: none;
  }

  .shop-scene,
  .shop-photo {
    min-height: 148px;
  }

  .scene-caption {
    left: 8px;
    right: 8px;
    bottom: 8px;
    padding: 10px;
  }

  .scene-tag {
    display: none;
  }

  .form-panel {
    padding: 24px 18px 20px;
  }

  .field-input,
  .login-btn,
  .register-btn {
    min-height: 50px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .field-input,
  .login-btn {
    transition: none;
  }
}
</style>
