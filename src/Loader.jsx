export default function Loader({ leaving }) {
  return (
    <div className={leaving ? "loader leave" : "loader"} role="status" aria-live="polite" aria-label="加载中">
      <p className="loader-mark">For Carrie</p>
      <p className="loader-line">我不会再用嘴上说爱你</p>
      <div className="loader-foot">
        <span>加载中</span>
        <div className="loader-track" aria-hidden="true">
          <i />
        </div>
      </div>
    </div>
  );
}
