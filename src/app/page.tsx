export default function Home() {
  return (
    <div className="flex flex-col m-10">
      <div role="tablist" className="tabs tabs-border">
        <a role="tab" className="tab">Tab 1</a>
        <a role="tab" className="tab tab-active">Tab 2</a>
        <a role="tab" className="tab">Tab 3</a>
      </div>

      <div role="tablist" className="tabs tabs-box mt-10">
        <a role="tab" className="tab">Tab 1</a>
        <a role="tab" className="tab tab-active">Tab 2</a>
        <a role="tab" className="tab">Tab 3</a>
      </div>
    </div>
  );
}
