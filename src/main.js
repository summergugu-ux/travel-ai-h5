import { createApp } from "vue";

import App from "./App.vue";
import {
  Button,
  Tabbar,
  TabbarItem,
  NavBar,
  NoticeBar,
  Field,
  Picker,
  Popup,
  Grid,
  GridItem,
  Loading,
  Empty,
  Collapse,
  CollapseItem,
  Tag,
} from "vant";
import "vant/lib/index.css";
import router from "./router";
import "./style.css";

const app = createApp(App);
app.use(Button);
app.use(Tabbar);
app.use(TabbarItem);
app.use(router);
app.use(NavBar);
app.use(NoticeBar);
app.use(Field);
app.use(Picker);
app.use(Popup);
app.use(Grid);
app.use(GridItem);
app.use(Loading);
app.use(Empty);
app.use(Collapse);
app.use(CollapseItem);
app.use(Tag);
app.mount("#app");
