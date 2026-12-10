
"use client";

export default function GoogleMap({
  height = "500px",
}) {
  const mapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.169938403732!2d77.37599007445189!3d28.62466847566906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4d9c513243ec1439%3A0xcd0295d8b15cea48!2sMuggun%20Technologies!5e0!3m2!1sen!2sin!4v1796400805903!5m2!1sen!2sin";

  return (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: "0px",
        overflow: "hidden",
      }}
    >
      <iframe
        title="Muggun Technologies Location"
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
