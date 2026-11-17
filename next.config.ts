import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  outputFileTracingIncludes: { "/*": ["./content/**/*"] },
  async redirects() {
    return [
      { source: "/Home.html", destination: "/", permanent: true },
      { source: "/About.html", destination: "/about", permanent: true },
      { source: "/Photo Gallery.html", destination: "/gallery", permanent: true },
      { source: "/Eid Project.html", destination: "/work/eid-projects", permanent: true },
      { source: "/Youth Executive Committee.html", destination: "/team/committee", permanent: true },
      { source: "/Youth Leaders Honour Board.html", destination: "/team/leadership-history", permanent: true },
      { source: "/Senior RCYs.html", destination: "/team/senior-rcys", permanent: true },
      { source: "/Notice.html", destination: "/resources/notices", permanent: true },
      { source: "/Rules for Upazila RCYs.html", destination: "/resources/governance", permanent: true },
      { source: "/UYE102101.html", destination: "/team/profiles/UYE102101", permanent: true },
      { source: "/UYE102102.html", destination: "/team/profiles/UYE102102", permanent: true },
      { source: "/UYE102103.html", destination: "/team/profiles/UYE102103", permanent: true },
      { source: "/UYE102104.html", destination: "/team/profiles/UYE102104", permanent: true },
      { source: "/UYE102105.html", destination: "/team/profiles/UYE102105", permanent: true },
      { source: "/UYE102106.html", destination: "/team/profiles/UYE102106", permanent: true },
      { source: "/UYE102107.html", destination: "/team/profiles/UYE102107", permanent: true },
      { source: "/UYE102108.html", destination: "/team/profiles/UYE102108", permanent: true },
      { source: "/UYE102109.html", destination: "/team/profiles/UYE102109", permanent: true },
      { source: "/UYE102110.html", destination: "/team/profiles/UYE102110", permanent: true },
      { source: "/UYE102111.html", destination: "/team/profiles/UYE102111", permanent: true },
      { source: "/UYE102112.html", destination: "/team/profiles/UYE102112", permanent: true },
      { source: "/UYE102113.html", destination: "/team/profiles/UYE102113", permanent: true },
      { source: "/UYE102115.html", destination: "/team/profiles/UYE102115", permanent: true },
      { source: "/UYE302501.html", destination: "/team/profiles/UYE302501", permanent: true },
      { source: "/UYE302502.html", destination: "/team/profiles/UYE302502", permanent: true },
      { source: "/UYE302503.html", destination: "/team/profiles/UYE302503", permanent: true },
      { source: "/UYE302504.html", destination: "/team/profiles/UYE302504", permanent: true },
      { source: "/UYE302505.html", destination: "/team/profiles/UYE302505", permanent: true },
      { source: "/UYE302506.html", destination: "/team/profiles/UYE302506", permanent: true },
      { source: "/UYE302507.html", destination: "/team/profiles/UYE302507", permanent: true }
    ];
  },
};

export default nextConfig;
