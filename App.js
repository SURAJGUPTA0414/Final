//nested struncture

{
  /* <div id="parent">
    <div id="child">
        <h1>suraj</h1>
    </div>

    <div id="child2">
        <h1>suraj</h1>
    </div>
</div> */
}

//reactelement(js object) => render method conver this to html elemnet which browser can understand

const nested = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement("div", { id: "child" },
    React.createElement("h1", {},"suraj")
  ),
  React.createElement("div", { id: "child2" },
    React.createElement("h2", {},"suraj")
  )
  ]
);

const heding = React.createElement("h1", { id: "heading" }, "hello world!");

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(nested);
