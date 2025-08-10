(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s);
    new MutationObserver(s => {
        for (const i of s)
            if (i.type === "childList")
                for (const o of i.addedNodes) o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(s) {
        const i = {};
        return s.integrity && (i.integrity = s.integrity), s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? i.credentials = "include" : s.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i
    }

    function r(s) {
        if (s.ep) return;
        s.ep = !0;
        const i = n(s);
        fetch(s.href, i)
    }
})();

function wp(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Ld = {
        exports: {}
    },
    Vi = {},
    Dd = {
        exports: {}
    },
    F = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var is = Symbol.for("react.element"),
    Sp = Symbol.for("react.portal"),
    Np = Symbol.for("react.fragment"),
    jp = Symbol.for("react.strict_mode"),
    kp = Symbol.for("react.profiler"),
    Cp = Symbol.for("react.provider"),
    Pp = Symbol.for("react.context"),
    Tp = Symbol.for("react.forward_ref"),
    Ep = Symbol.for("react.suspense"),
    bp = Symbol.for("react.memo"),
    Ap = Symbol.for("react.lazy"),
    pu = Symbol.iterator;

function Mp(e) {
    return e === null || typeof e != "object" ? null : (e = pu && e[pu] || e["@@iterator"], typeof e == "function" ? e : null)
}
var Rd = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    },
    Vd = Object.assign,
    _d = {};

function lr(e, t, n) {
    this.props = e, this.context = t, this.refs = _d, this.updater = n || Rd
}
lr.prototype.isReactComponent = {};
lr.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
};
lr.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
};

function Fd() {}
Fd.prototype = lr.prototype;

function ql(e, t, n) {
    this.props = e, this.context = t, this.refs = _d, this.updater = n || Rd
}
var ea = ql.prototype = new Fd;
ea.constructor = ql;
Vd(ea, lr.prototype);
ea.isPureReactComponent = !0;
var gu = Array.isArray,
    Id = Object.prototype.hasOwnProperty,
    ta = {
        current: null
    },
    Od = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function zd(e, t, n) {
    var r, s = {},
        i = null,
        o = null;
    if (t != null)
        for (r in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (i = "" + t.key), t) Id.call(t, r) && !Od.hasOwnProperty(r) && (s[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1) s.children = n;
    else if (1 < a) {
        for (var u = Array(a), c = 0; c < a; c++) u[c] = arguments[c + 2];
        s.children = u
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps, a) s[r] === void 0 && (s[r] = a[r]);
    return {
        $$typeof: is,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: ta.current
    }
}

function Lp(e, t) {
    return {
        $$typeof: is,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}

function na(e) {
    return typeof e == "object" && e !== null && e.$$typeof === is
}

function Dp(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var xu = /\/+/g;

function oo(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Dp("" + e.key) : t.toString(36)
}

function Fs(e, t, n, r, s) {
    var i = typeof e;
    (i === "undefined" || i === "boolean") && (e = null);
    var o = !1;
    if (e === null) o = !0;
    else switch (i) {
        case "string":
        case "number":
            o = !0;
            break;
        case "object":
            switch (e.$$typeof) {
                case is:
                case Sp:
                    o = !0
            }
    }
    if (o) return o = e, s = s(o), e = r === "" ? "." + oo(o, 0) : r, gu(s) ? (n = "", e != null && (n = e.replace(xu, "$&/") + "/"), Fs(s, t, n, "", function(c) {
        return c
    })) : s != null && (na(s) && (s = Lp(s, n + (!s.key || o && o.key === s.key ? "" : ("" + s.key).replace(xu, "$&/") + "/") + e)), t.push(s)), 1;
    if (o = 0, r = r === "" ? "." : r + ":", gu(e))
        for (var a = 0; a < e.length; a++) {
            i = e[a];
            var u = r + oo(i, a);
            o += Fs(i, t, n, u, s)
        } else if (u = Mp(e), typeof u == "function")
            for (e = u.call(e), a = 0; !(i = e.next()).done;) i = i.value, u = r + oo(i, a++), o += Fs(i, t, n, u, s);
        else if (i === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return o
}

function gs(e, t, n) {
    if (e == null) return e;
    var r = [],
        s = 0;
    return Fs(e, r, "", "", function(i) {
        return t.call(n, i, s++)
    }), r
}

function Rp(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n)
        }), e._status === -1 && (e._status = 0, e._result = t)
    }
    if (e._status === 1) return e._result.default;
    throw e._result
}
var Ne = {
        current: null
    },
    Is = {
        transition: null
    },
    Vp = {
        ReactCurrentDispatcher: Ne,
        ReactCurrentBatchConfig: Is,
        ReactCurrentOwner: ta
    };

function Bd() {
    throw Error("act(...) is not supported in production builds of React.")
}
F.Children = {
    map: gs,
    forEach: function(e, t, n) {
        gs(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return gs(e, function() {
            t++
        }), t
    },
    toArray: function(e) {
        return gs(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!na(e)) throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
F.Component = lr;
F.Fragment = Np;
F.Profiler = kp;
F.PureComponent = ql;
F.StrictMode = jp;
F.Suspense = Ep;
F.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Vp;
F.act = Bd;
F.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Vd({}, e.props),
        s = e.key,
        i = e.ref,
        o = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref, o = ta.current), t.key !== void 0 && (s = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
        for (u in t) Id.call(t, u) && !Od.hasOwnProperty(u) && (r[u] = t[u] === void 0 && a !== void 0 ? a[u] : t[u])
    }
    var u = arguments.length - 2;
    if (u === 1) r.children = n;
    else if (1 < u) {
        a = Array(u);
        for (var c = 0; c < u; c++) a[c] = arguments[c + 2];
        r.children = a
    }
    return {
        $$typeof: is,
        type: e.type,
        key: s,
        ref: i,
        props: r,
        _owner: o
    }
};
F.createContext = function(e) {
    return e = {
        $$typeof: Pp,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    }, e.Provider = {
        $$typeof: Cp,
        _context: e
    }, e.Consumer = e
};
F.createElement = zd;
F.createFactory = function(e) {
    var t = zd.bind(null, e);
    return t.type = e, t
};
F.createRef = function() {
    return {
        current: null
    }
};
F.forwardRef = function(e) {
    return {
        $$typeof: Tp,
        render: e
    }
};
F.isValidElement = na;
F.lazy = function(e) {
    return {
        $$typeof: Ap,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Rp
    }
};
F.memo = function(e, t) {
    return {
        $$typeof: bp,
        type: e,
        compare: t === void 0 ? null : t
    }
};
F.startTransition = function(e) {
    var t = Is.transition;
    Is.transition = {};
    try {
        e()
    } finally {
        Is.transition = t
    }
};
F.unstable_act = Bd;
F.useCallback = function(e, t) {
    return Ne.current.useCallback(e, t)
};
F.useContext = function(e) {
    return Ne.current.useContext(e)
};
F.useDebugValue = function() {};
F.useDeferredValue = function(e) {
    return Ne.current.useDeferredValue(e)
};
F.useEffect = function(e, t) {
    return Ne.current.useEffect(e, t)
};
F.useId = function() {
    return Ne.current.useId()
};
F.useImperativeHandle = function(e, t, n) {
    return Ne.current.useImperativeHandle(e, t, n)
};
F.useInsertionEffect = function(e, t) {
    return Ne.current.useInsertionEffect(e, t)
};
F.useLayoutEffect = function(e, t) {
    return Ne.current.useLayoutEffect(e, t)
};
F.useMemo = function(e, t) {
    return Ne.current.useMemo(e, t)
};
F.useReducer = function(e, t, n) {
    return Ne.current.useReducer(e, t, n)
};
F.useRef = function(e) {
    return Ne.current.useRef(e)
};
F.useState = function(e) {
    return Ne.current.useState(e)
};
F.useSyncExternalStore = function(e, t, n) {
    return Ne.current.useSyncExternalStore(e, t, n)
};
F.useTransition = function() {
    return Ne.current.useTransition()
};
F.version = "18.3.1";
Dd.exports = F;
var N = Dd.exports;
const Ud = wp(N);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _p = N,
    Fp = Symbol.for("react.element"),
    Ip = Symbol.for("react.fragment"),
    Op = Object.prototype.hasOwnProperty,
    zp = _p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    Bp = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function $d(e, t, n) {
    var r, s = {},
        i = null,
        o = null;
    n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (o = t.ref);
    for (r in t) Op.call(t, r) && !Bp.hasOwnProperty(r) && (s[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps, t) s[r] === void 0 && (s[r] = t[r]);
    return {
        $$typeof: Fp,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: zp.current
    }
}
Vi.Fragment = Ip;
Vi.jsx = $d;
Vi.jsxs = $d;
Ld.exports = Vi;
var l = Ld.exports,
    Hd = {
        exports: {}
    },
    _e = {},
    Wd = {
        exports: {}
    },
    Gd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(E, D) {
        var V = E.length;
        E.push(D);
        e: for (; 0 < V;) {
            var R = V - 1 >>> 1,
                W = E[R];
            if (0 < s(W, D)) E[R] = D, E[V] = W, V = R;
            else break e
        }
    }

    function n(E) {
        return E.length === 0 ? null : E[0]
    }

    function r(E) {
        if (E.length === 0) return null;
        var D = E[0],
            V = E.pop();
        if (V !== D) {
            E[0] = V;
            e: for (var R = 0, W = E.length, Zt = W >>> 1; R < Zt;) {
                var tt = 2 * (R + 1) - 1,
                    Pn = E[tt],
                    Ae = tt + 1,
                    Jt = E[Ae];
                if (0 > s(Pn, V)) Ae < W && 0 > s(Jt, Pn) ? (E[R] = Jt, E[Ae] = V, R = Ae) : (E[R] = Pn, E[tt] = V, R = tt);
                else if (Ae < W && 0 > s(Jt, V)) E[R] = Jt, E[Ae] = V, R = Ae;
                else break e
            }
        }
        return D
    }

    function s(E, D) {
        var V = E.sortIndex - D.sortIndex;
        return V !== 0 ? V : E.id - D.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        e.unstable_now = function() {
            return i.now()
        }
    } else {
        var o = Date,
            a = o.now();
        e.unstable_now = function() {
            return o.now() - a
        }
    }
    var u = [],
        c = [],
        d = 1,
        f = null,
        m = 3,
        x = !1,
        y = !1,
        v = !1,
        j = typeof setTimeout == "function" ? setTimeout : null,
        g = typeof clearTimeout == "function" ? clearTimeout : null,
        h = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function p(E) {
        for (var D = n(c); D !== null;) {
            if (D.callback === null) r(c);
            else if (D.startTime <= E) r(c), D.sortIndex = D.expirationTime, t(u, D);
            else break;
            D = n(c)
        }
    }

    function w(E) {
        if (v = !1, p(E), !y)
            if (n(u) !== null) y = !0, ee(S);
            else {
                var D = n(c);
                D !== null && Ie(w, D.startTime - E)
            }
    }

    function S(E, D) {
        y = !1, v && (v = !1, g(C), C = -1), x = !0;
        var V = m;
        try {
            for (p(D), f = n(u); f !== null && (!(f.expirationTime > D) || E && !K());) {
                var R = f.callback;
                if (typeof R == "function") {
                    f.callback = null, m = f.priorityLevel;
                    var W = R(f.expirationTime <= D);
                    D = e.unstable_now(), typeof W == "function" ? f.callback = W : f === n(u) && r(u), p(D)
                } else r(u);
                f = n(u)
            }
            if (f !== null) var Zt = !0;
            else {
                var tt = n(c);
                tt !== null && Ie(w, tt.startTime - D), Zt = !1
            }
            return Zt
        } finally {
            f = null, m = V, x = !1
        }
    }
    var T = !1,
        k = null,
        C = -1,
        A = 5,
        M = -1;

    function K() {
        return !(e.unstable_now() - M < A)
    }

    function J() {
        if (k !== null) {
            var E = e.unstable_now();
            M = E;
            var D = !0;
            try {
                D = k(!0, E)
            } finally {
                D ? ae() : (T = !1, k = null)
            }
        } else T = !1
    }
    var ae;
    if (typeof h == "function") ae = function() {
        h(J)
    };
    else if (typeof MessageChannel < "u") {
        var re = new MessageChannel,
            et = re.port2;
        re.port1.onmessage = J, ae = function() {
            et.postMessage(null)
        }
    } else ae = function() {
        j(J, 0)
    };

    function ee(E) {
        k = E, T || (T = !0, ae())
    }

    function Ie(E, D) {
        C = j(function() {
            E(e.unstable_now())
        }, D)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(E) {
        E.callback = null
    }, e.unstable_continueExecution = function() {
        y || x || (y = !0, ee(S))
    }, e.unstable_forceFrameRate = function(E) {
        0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : A = 0 < E ? Math.floor(1e3 / E) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
        return m
    }, e.unstable_getFirstCallbackNode = function() {
        return n(u)
    }, e.unstable_next = function(E) {
        switch (m) {
            case 1:
            case 2:
            case 3:
                var D = 3;
                break;
            default:
                D = m
        }
        var V = m;
        m = D;
        try {
            return E()
        } finally {
            m = V
        }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(E, D) {
        switch (E) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                E = 3
        }
        var V = m;
        m = E;
        try {
            return D()
        } finally {
            m = V
        }
    }, e.unstable_scheduleCallback = function(E, D, V) {
        var R = e.unstable_now();
        switch (typeof V == "object" && V !== null ? (V = V.delay, V = typeof V == "number" && 0 < V ? R + V : R) : V = R, E) {
            case 1:
                var W = -1;
                break;
            case 2:
                W = 250;
                break;
            case 5:
                W = 1073741823;
                break;
            case 4:
                W = 1e4;
                break;
            default:
                W = 5e3
        }
        return W = V + W, E = {
            id: d++,
            callback: D,
            priorityLevel: E,
            startTime: V,
            expirationTime: W,
            sortIndex: -1
        }, V > R ? (E.sortIndex = V, t(c, E), n(u) === null && E === n(c) && (v ? (g(C), C = -1) : v = !0, Ie(w, V - R))) : (E.sortIndex = W, t(u, E), y || x || (y = !0, ee(S))), E
    }, e.unstable_shouldYield = K, e.unstable_wrapCallback = function(E) {
        var D = m;
        return function() {
            var V = m;
            m = D;
            try {
                return E.apply(this, arguments)
            } finally {
                m = V
            }
        }
    }
})(Gd);
Wd.exports = Gd;
var Up = Wd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $p = N,
    Re = Up;

function P(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Kd = new Set,
    Or = {};

function Nn(e, t) {
    Xn(e, t), Xn(e + "Capture", t)
}

function Xn(e, t) {
    for (Or[e] = t, e = 0; e < t.length; e++) Kd.add(t[e])
}
var xt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    Go = Object.prototype.hasOwnProperty,
    Hp = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    yu = {},
    vu = {};

function Wp(e) {
    return Go.call(vu, e) ? !0 : Go.call(yu, e) ? !1 : Hp.test(e) ? vu[e] = !0 : (yu[e] = !0, !1)
}

function Gp(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
        default:
            return !1
    }
}

function Kp(e, t, n, r) {
    if (t === null || typeof t > "u" || Gp(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
    }
    return !1
}

function je(e, t, n, r, s, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = s, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = o
}
var me = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    me[e] = new je(e, 0, !1, e, null, !1, !1)
});
[
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"]
].forEach(function(e) {
    var t = e[0];
    me[t] = new je(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    me[e] = new je(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    me[e] = new je(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    me[e] = new je(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    me[e] = new je(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function(e) {
    me[e] = new je(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    me[e] = new je(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function(e) {
    me[e] = new je(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var ra = /[\-:]([a-z])/g;

function sa(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(ra, sa);
    me[t] = new je(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ra, sa);
    me[t] = new je(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ra, sa);
    me[t] = new je(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    me[e] = new je(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
me.xlinkHref = new je("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
    me[e] = new je(e, 1, !1, e.toLowerCase(), null, !0, !0)
});

function ia(e, t, n, r) {
    var s = me.hasOwnProperty(t) ? me[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Kp(t, n, s, r) && (n = null), r || s === null ? Wp(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName, r = s.attributeNamespace, n === null ? e.removeAttribute(t) : (s = s.type, n = s === 3 || s === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var Nt = $p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    xs = Symbol.for("react.element"),
    En = Symbol.for("react.portal"),
    bn = Symbol.for("react.fragment"),
    oa = Symbol.for("react.strict_mode"),
    Ko = Symbol.for("react.profiler"),
    Yd = Symbol.for("react.provider"),
    Qd = Symbol.for("react.context"),
    la = Symbol.for("react.forward_ref"),
    Yo = Symbol.for("react.suspense"),
    Qo = Symbol.for("react.suspense_list"),
    aa = Symbol.for("react.memo"),
    Ct = Symbol.for("react.lazy"),
    Xd = Symbol.for("react.offscreen"),
    wu = Symbol.iterator;

function cr(e) {
    return e === null || typeof e != "object" ? null : (e = wu && e[wu] || e["@@iterator"], typeof e == "function" ? e : null)
}
var Z = Object.assign,
    lo;

function wr(e) {
    if (lo === void 0) try {
        throw Error()
    } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        lo = t && t[1] || ""
    }
    return `
` + lo + e
}
var ao = !1;

function uo(e, t) {
    if (!e || ao) return "";
    ao = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                    throw Error()
                }, Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (c) {
                    var r = c
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (c) {
                    r = c
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (c) {
                r = c
            }
            e()
        }
    } catch (c) {
        if (c && r && typeof c.stack == "string") {
            for (var s = c.stack.split(`
`), i = r.stack.split(`
`), o = s.length - 1, a = i.length - 1; 1 <= o && 0 <= a && s[o] !== i[a];) a--;
            for (; 1 <= o && 0 <= a; o--, a--)
                if (s[o] !== i[a]) {
                    if (o !== 1 || a !== 1)
                        do
                            if (o--, a--, 0 > a || s[o] !== i[a]) {
                                var u = `
` + s[o].replace(" at new ", " at ");
                                return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u
                            }
                    while (1 <= o && 0 <= a);
                    break
                }
        }
    } finally {
        ao = !1, Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? wr(e) : ""
}

function Yp(e) {
    switch (e.tag) {
        case 5:
            return wr(e.type);
        case 16:
            return wr("Lazy");
        case 13:
            return wr("Suspense");
        case 19:
            return wr("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = uo(e.type, !1), e;
        case 11:
            return e = uo(e.type.render, !1), e;
        case 1:
            return e = uo(e.type, !0), e;
        default:
            return ""
    }
}

function Xo(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
        case bn:
            return "Fragment";
        case En:
            return "Portal";
        case Ko:
            return "Profiler";
        case oa:
            return "StrictMode";
        case Yo:
            return "Suspense";
        case Qo:
            return "SuspenseList"
    }
    if (typeof e == "object") switch (e.$$typeof) {
        case Qd:
            return (e.displayName || "Context") + ".Consumer";
        case Yd:
            return (e._context.displayName || "Context") + ".Provider";
        case la:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case aa:
            return t = e.displayName || null, t !== null ? t : Xo(e.type) || "Memo";
        case Ct:
            t = e._payload, e = e._init;
            try {
                return Xo(e(t))
            } catch {}
    }
    return null
}

function Qp(e) {
    var t = e.type;
    switch (e.tag) {
        case 24:
            return "Cache";
        case 9:
            return (t.displayName || "Context") + ".Consumer";
        case 10:
            return (t._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
            return "Fragment";
        case 5:
            return t;
        case 4:
            return "Portal";
        case 3:
            return "Root";
        case 6:
            return "Text";
        case 16:
            return Xo(t);
        case 8:
            return t === oa ? "StrictMode" : "Mode";
        case 22:
            return "Offscreen";
        case 12:
            return "Profiler";
        case 21:
            return "Scope";
        case 13:
            return "Suspense";
        case 19:
            return "SuspenseList";
        case 25:
            return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == "function") return t.displayName || t.name || null;
            if (typeof t == "string") return t
    }
    return null
}

function Ut(e) {
    switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
    }
}

function Zd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}

function Xp(e) {
    var t = Zd(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var s = n.get,
            i = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return s.call(this)
            },
            set: function(o) {
                r = "" + o, i.call(this, o)
            }
        }), Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }), {
            getValue: function() {
                return r
            },
            setValue: function(o) {
                r = "" + o
            },
            stopTracking: function() {
                e._valueTracker = null, delete e[t]
            }
        }
    }
}

function ys(e) {
    e._valueTracker || (e._valueTracker = Xp(e))
}

function Jd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
        r = "";
    return e && (r = Zd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
}

function Js(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}

function Zo(e, t) {
    var n = t.checked;
    return Z({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ? ? e._wrapperState.initialChecked
    })
}

function Su(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
    n = Ut(t.value != null ? t.value : n), e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}

function qd(e, t) {
    t = t.checked, t != null && ia(e, "checked", t, !1)
}

function Jo(e, t) {
    qd(e, t);
    var n = Ut(t.value),
        r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? qo(e, t.type, n) : t.hasOwnProperty("defaultValue") && qo(e, t.type, Ut(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}

function Nu(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
        t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
}

function qo(e, t, n) {
    (t !== "number" || Js(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Sr = Array.isArray;

function Hn(e, t, n, r) {
    if (e = e.options, t) {
        t = {};
        for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
        for (n = 0; n < e.length; n++) s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + Ut(n), t = null, s = 0; s < e.length; s++) {
            if (e[s].value === n) {
                e[s].selected = !0, r && (e[s].defaultSelected = !0);
                return
            }
            t !== null || e[s].disabled || (t = e[s])
        }
        t !== null && (t.selected = !0)
    }
}

function el(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(P(91));
    return Z({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}

function ju(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children, t = t.defaultValue, n != null) {
            if (t != null) throw Error(P(92));
            if (Sr(n)) {
                if (1 < n.length) throw Error(P(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""), n = t
    }
    e._wrapperState = {
        initialValue: Ut(n)
    }
}

function ef(e, t) {
    var n = Ut(t.value),
        r = Ut(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
}

function ku(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}

function tf(e) {
    switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
    }
}

function tl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? tf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var vs, nf = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, s) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, s)
        })
    } : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
        for (vs = vs || document.createElement("div"), vs.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = vs.firstChild; e.firstChild;) e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild)
    }
});

function zr(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Cr = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    },
    Zp = ["Webkit", "ms", "Moz", "O"];
Object.keys(Cr).forEach(function(e) {
    Zp.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1), Cr[t] = Cr[e]
    })
});

function rf(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Cr.hasOwnProperty(e) && Cr[e] ? ("" + t).trim() : t + "px"
}

function sf(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0,
                s = rf(n, t[n], r);
            n === "float" && (n = "cssFloat"), r ? e.setProperty(n, s) : e[n] = s
        }
}
var Jp = Z({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});

function nl(e, t) {
    if (t) {
        if (Jp[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(P(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null) throw Error(P(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(P(61))
        }
        if (t.style != null && typeof t.style != "object") throw Error(P(62))
    }
}

function rl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
    }
}
var sl = null;

function ua(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
}
var il = null,
    Wn = null,
    Gn = null;

function Cu(e) {
    if (e = as(e)) {
        if (typeof il != "function") throw Error(P(280));
        var t = e.stateNode;
        t && (t = zi(t), il(e.stateNode, e.type, t))
    }
}

function of (e) {
    Wn ? Gn ? Gn.push(e) : Gn = [e] : Wn = e
}

function lf() {
    if (Wn) {
        var e = Wn,
            t = Gn;
        if (Gn = Wn = null, Cu(e), t)
            for (e = 0; e < t.length; e++) Cu(t[e])
    }
}

function af(e, t) {
    return e(t)
}

function uf() {}
var co = !1;

function cf(e, t, n) {
    if (co) return e(t, n);
    co = !0;
    try {
        return af(e, t, n)
    } finally {
        co = !1, (Wn !== null || Gn !== null) && (uf(), lf())
    }
}

function Br(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = zi(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
            break e;
        default:
            e = !1
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(P(231, t, typeof n));
    return n
}
var ol = !1;
if (xt) try {
    var dr = {};
    Object.defineProperty(dr, "passive", {
        get: function() {
            ol = !0
        }
    }), window.addEventListener("test", dr, dr), window.removeEventListener("test", dr, dr)
} catch {
    ol = !1
}

function qp(e, t, n, r, s, i, o, a, u) {
    var c = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, c)
    } catch (d) {
        this.onError(d)
    }
}
var Pr = !1,
    qs = null,
    ei = !1,
    ll = null,
    e0 = {
        onError: function(e) {
            Pr = !0, qs = e
        }
    };

function t0(e, t, n, r, s, i, o, a, u) {
    Pr = !1, qs = null, qp.apply(e0, arguments)
}

function n0(e, t, n, r, s, i, o, a, u) {
    if (t0.apply(this, arguments), Pr) {
        if (Pr) {
            var c = qs;
            Pr = !1, qs = null
        } else throw Error(P(198));
        ei || (ei = !0, ll = c)
    }
}

function jn(e) {
    var t = e,
        n = e;
    if (e.alternate)
        for (; t.return;) t = t.return;
    else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
    }
    return t.tag === 3 ? n : null
}

function df(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
    }
    return null
}

function Pu(e) {
    if (jn(e) !== e) throw Error(P(188))
}

function r0(e) {
    var t = e.alternate;
    if (!t) {
        if (t = jn(e), t === null) throw Error(P(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t;;) {
        var s = n.return;
        if (s === null) break;
        var i = s.alternate;
        if (i === null) {
            if (r = s.return, r !== null) {
                n = r;
                continue
            }
            break
        }
        if (s.child === i.child) {
            for (i = s.child; i;) {
                if (i === n) return Pu(s), e;
                if (i === r) return Pu(s), t;
                i = i.sibling
            }
            throw Error(P(188))
        }
        if (n.return !== r.return) n = s, r = i;
        else {
            for (var o = !1, a = s.child; a;) {
                if (a === n) {
                    o = !0, n = s, r = i;
                    break
                }
                if (a === r) {
                    o = !0, r = s, n = i;
                    break
                }
                a = a.sibling
            }
            if (!o) {
                for (a = i.child; a;) {
                    if (a === n) {
                        o = !0, n = i, r = s;
                        break
                    }
                    if (a === r) {
                        o = !0, r = i, n = s;
                        break
                    }
                    a = a.sibling
                }
                if (!o) throw Error(P(189))
            }
        }
        if (n.alternate !== r) throw Error(P(190))
    }
    if (n.tag !== 3) throw Error(P(188));
    return n.stateNode.current === n ? e : t
}

function ff(e) {
    return e = r0(e), e !== null ? mf(e) : null
}

function mf(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
        var t = mf(e);
        if (t !== null) return t;
        e = e.sibling
    }
    return null
}
var hf = Re.unstable_scheduleCallback,
    Tu = Re.unstable_cancelCallback,
    s0 = Re.unstable_shouldYield,
    i0 = Re.unstable_requestPaint,
    te = Re.unstable_now,
    o0 = Re.unstable_getCurrentPriorityLevel,
    ca = Re.unstable_ImmediatePriority,
    pf = Re.unstable_UserBlockingPriority,
    ti = Re.unstable_NormalPriority,
    l0 = Re.unstable_LowPriority,
    gf = Re.unstable_IdlePriority,
    _i = null,
    it = null;

function a0(e) {
    if (it && typeof it.onCommitFiberRoot == "function") try {
        it.onCommitFiberRoot(_i, e, void 0, (e.current.flags & 128) === 128)
    } catch {}
}
var Ze = Math.clz32 ? Math.clz32 : d0,
    u0 = Math.log,
    c0 = Math.LN2;

function d0(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (u0(e) / c0 | 0) | 0
}
var ws = 64,
    Ss = 4194304;

function Nr(e) {
    switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
    }
}

function ni(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
        s = e.suspendedLanes,
        i = e.pingedLanes,
        o = n & 268435455;
    if (o !== 0) {
        var a = o & ~s;
        a !== 0 ? r = Nr(a) : (i &= o, i !== 0 && (r = Nr(i)))
    } else o = n & ~s, o !== 0 ? r = Nr(o) : i !== 0 && (r = Nr(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && !(t & s) && (s = r & -r, i = t & -t, s >= i || s === 16 && (i & 4194240) !== 0)) return t;
    if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
        for (e = e.entanglements, t &= r; 0 < t;) n = 31 - Ze(t), s = 1 << n, r |= e[n], t &= ~s;
    return r
}

function f0(e, t) {
    switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
    }
}

function m0(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, i = e.pendingLanes; 0 < i;) {
        var o = 31 - Ze(i),
            a = 1 << o,
            u = s[o];
        u === -1 ? (!(a & n) || a & r) && (s[o] = f0(a, t)) : u <= t && (e.expiredLanes |= a), i &= ~a
    }
}

function al(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}

function xf() {
    var e = ws;
    return ws <<= 1, !(ws & 4194240) && (ws = 64), e
}

function fo(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t
}

function os(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ze(t), e[t] = n
}

function h0(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
        var s = 31 - Ze(n),
            i = 1 << s;
        t[s] = 0, r[s] = -1, e[s] = -1, n &= ~i
    }
}

function da(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n;) {
        var r = 31 - Ze(n),
            s = 1 << r;
        s & t | e[r] & t && (e[r] |= t), n &= ~s
    }
}
var O = 0;

function yf(e) {
    return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var vf, fa, wf, Sf, Nf, ul = !1,
    Ns = [],
    Lt = null,
    Dt = null,
    Rt = null,
    Ur = new Map,
    $r = new Map,
    Et = [],
    p0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

function Eu(e, t) {
    switch (e) {
        case "focusin":
        case "focusout":
            Lt = null;
            break;
        case "dragenter":
        case "dragleave":
            Dt = null;
            break;
        case "mouseover":
        case "mouseout":
            Rt = null;
            break;
        case "pointerover":
        case "pointerout":
            Ur.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            $r.delete(t.pointerId)
    }
}

function fr(e, t, n, r, s, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [s]
    }, t !== null && (t = as(t), t !== null && fa(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e)
}

function g0(e, t, n, r, s) {
    switch (t) {
        case "focusin":
            return Lt = fr(Lt, e, t, n, r, s), !0;
        case "dragenter":
            return Dt = fr(Dt, e, t, n, r, s), !0;
        case "mouseover":
            return Rt = fr(Rt, e, t, n, r, s), !0;
        case "pointerover":
            var i = s.pointerId;
            return Ur.set(i, fr(Ur.get(i) || null, e, t, n, r, s)), !0;
        case "gotpointercapture":
            return i = s.pointerId, $r.set(i, fr($r.get(i) || null, e, t, n, r, s)), !0
    }
    return !1
}

function jf(e) {
    var t = ln(e.target);
    if (t !== null) {
        var n = jn(t);
        if (n !== null) {
            if (t = n.tag, t === 13) {
                if (t = df(n), t !== null) {
                    e.blockedOn = t, Nf(e.priority, function() {
                        wf(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}

function Os(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
        var n = cl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type, n);
            sl = r, n.target.dispatchEvent(r), sl = null
        } else return t = as(n), t !== null && fa(t), e.blockedOn = n, !1;
        t.shift()
    }
    return !0
}

function bu(e, t, n) {
    Os(e) && n.delete(t)
}

function x0() {
    ul = !1, Lt !== null && Os(Lt) && (Lt = null), Dt !== null && Os(Dt) && (Dt = null), Rt !== null && Os(Rt) && (Rt = null), Ur.forEach(bu), $r.forEach(bu)
}

function mr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ul || (ul = !0, Re.unstable_scheduleCallback(Re.unstable_NormalPriority, x0)))
}

function Hr(e) {
    function t(s) {
        return mr(s, e)
    }
    if (0 < Ns.length) {
        mr(Ns[0], e);
        for (var n = 1; n < Ns.length; n++) {
            var r = Ns[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Lt !== null && mr(Lt, e), Dt !== null && mr(Dt, e), Rt !== null && mr(Rt, e), Ur.forEach(t), $r.forEach(t), n = 0; n < Et.length; n++) r = Et[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Et.length && (n = Et[0], n.blockedOn === null);) jf(n), n.blockedOn === null && Et.shift()
}
var Kn = Nt.ReactCurrentBatchConfig,
    ri = !0;

function y0(e, t, n, r) {
    var s = O,
        i = Kn.transition;
    Kn.transition = null;
    try {
        O = 1, ma(e, t, n, r)
    } finally {
        O = s, Kn.transition = i
    }
}

function v0(e, t, n, r) {
    var s = O,
        i = Kn.transition;
    Kn.transition = null;
    try {
        O = 4, ma(e, t, n, r)
    } finally {
        O = s, Kn.transition = i
    }
}

function ma(e, t, n, r) {
    if (ri) {
        var s = cl(e, t, n, r);
        if (s === null) No(e, t, r, si, n), Eu(e, r);
        else if (g0(s, e, t, n, r)) r.stopPropagation();
        else if (Eu(e, r), t & 4 && -1 < p0.indexOf(e)) {
            for (; s !== null;) {
                var i = as(s);
                if (i !== null && vf(i), i = cl(e, t, n, r), i === null && No(e, t, r, si, n), i === s) break;
                s = i
            }
            s !== null && r.stopPropagation()
        } else No(e, t, r, null, n)
    }
}
var si = null;

function cl(e, t, n, r) {
    if (si = null, e = ua(r), e = ln(e), e !== null)
        if (t = jn(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
        if (e = df(t), e !== null) return e;
        e = null
    } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null
    } else t !== e && (e = null);
    return si = e, null
}

function kf(e) {
    switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 4;
        case "message":
            switch (o0()) {
                case ca:
                    return 1;
                case pf:
                    return 4;
                case ti:
                case l0:
                    return 16;
                case gf:
                    return 536870912;
                default:
                    return 16
            }
        default:
            return 16
    }
}
var At = null,
    ha = null,
    zs = null;

function Cf() {
    if (zs) return zs;
    var e, t = ha,
        n = t.length,
        r, s = "value" in At ? At.value : At.textContent,
        i = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++);
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === s[i - r]; r++);
    return zs = s.slice(e, 1 < r ? 1 - r : void 0)
}

function Bs(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
}

function js() {
    return !0
}

function Au() {
    return !1
}

function Fe(e) {
    function t(n, r, s, i, o) {
        this._reactName = n, this._targetInst = s, this.type = r, this.nativeEvent = i, this.target = o, this.currentTarget = null;
        for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(i) : i[a]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? js : Au, this.isPropagationStopped = Au, this
    }
    return Z(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = js)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = js)
        },
        persist: function() {},
        isPersistent: js
    }), t
}
var ar = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    },
    pa = Fe(ar),
    ls = Z({}, ar, {
        view: 0,
        detail: 0
    }),
    w0 = Fe(ls),
    mo, ho, hr, Fi = Z({}, ls, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: ga,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== hr && (hr && e.type === "mousemove" ? (mo = e.screenX - hr.screenX, ho = e.screenY - hr.screenY) : ho = mo = 0, hr = e), mo)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : ho
        }
    }),
    Mu = Fe(Fi),
    S0 = Z({}, Fi, {
        dataTransfer: 0
    }),
    N0 = Fe(S0),
    j0 = Z({}, ls, {
        relatedTarget: 0
    }),
    po = Fe(j0),
    k0 = Z({}, ar, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    C0 = Fe(k0),
    P0 = Z({}, ar, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }),
    T0 = Fe(P0),
    E0 = Z({}, ar, {
        data: 0
    }),
    Lu = Fe(E0),
    b0 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    },
    A0 = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    },
    M0 = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };

function L0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = M0[e]) ? !!t[e] : !1
}

function ga() {
    return L0
}
var D0 = Z({}, ls, {
        key: function(e) {
            if (e.key) {
                var t = b0[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = Bs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? A0[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: ga,
        charCode: function(e) {
            return e.type === "keypress" ? Bs(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? Bs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }),
    R0 = Fe(D0),
    V0 = Z({}, Fi, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    }),
    Du = Fe(V0),
    _0 = Z({}, ls, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: ga
    }),
    F0 = Fe(_0),
    I0 = Z({}, ar, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    O0 = Fe(I0),
    z0 = Z({}, Fi, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }),
    B0 = Fe(z0),
    U0 = [9, 13, 27, 32],
    xa = xt && "CompositionEvent" in window,
    Tr = null;
xt && "documentMode" in document && (Tr = document.documentMode);
var $0 = xt && "TextEvent" in window && !Tr,
    Pf = xt && (!xa || Tr && 8 < Tr && 11 >= Tr),
    Ru = " ",
    Vu = !1;

function Tf(e, t) {
    switch (e) {
        case "keyup":
            return U0.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
    }
}

function Ef(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
}
var An = !1;

function H0(e, t) {
    switch (e) {
        case "compositionend":
            return Ef(t);
        case "keypress":
            return t.which !== 32 ? null : (Vu = !0, Ru);
        case "textInput":
            return e = t.data, e === Ru && Vu ? null : e;
        default:
            return null
    }
}

function W0(e, t) {
    if (An) return e === "compositionend" || !xa && Tf(e, t) ? (e = Cf(), zs = ha = At = null, An = !1, e) : null;
    switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length) return t.char;
                if (t.which) return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Pf && t.locale !== "ko" ? null : t.data;
        default:
            return null
    }
}
var G0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};

function _u(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!G0[e.type] : t === "textarea"
}

function bf(e, t, n, r) { of (r), t = ii(t, "onChange"), 0 < t.length && (n = new pa("onChange", "change", null, n, r), e.push({
        event: n,
        listeners: t
    }))
}
var Er = null,
    Wr = null;

function K0(e) {
    zf(e, 0)
}

function Ii(e) {
    var t = Dn(e);
    if (Jd(t)) return e
}

function Y0(e, t) {
    if (e === "change") return t
}
var Af = !1;
if (xt) {
    var go;
    if (xt) {
        var xo = "oninput" in document;
        if (!xo) {
            var Fu = document.createElement("div");
            Fu.setAttribute("oninput", "return;"), xo = typeof Fu.oninput == "function"
        }
        go = xo
    } else go = !1;
    Af = go && (!document.documentMode || 9 < document.documentMode)
}

function Iu() {
    Er && (Er.detachEvent("onpropertychange", Mf), Wr = Er = null)
}

function Mf(e) {
    if (e.propertyName === "value" && Ii(Wr)) {
        var t = [];
        bf(t, Wr, e, ua(e)), cf(K0, t)
    }
}

function Q0(e, t, n) {
    e === "focusin" ? (Iu(), Er = t, Wr = n, Er.attachEvent("onpropertychange", Mf)) : e === "focusout" && Iu()
}

function X0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ii(Wr)
}

function Z0(e, t) {
    if (e === "click") return Ii(t)
}

function J0(e, t) {
    if (e === "input" || e === "change") return Ii(t)
}

function q0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var qe = typeof Object.is == "function" ? Object.is : q0;

function Gr(e, t) {
    if (qe(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e),
        r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
        var s = n[r];
        if (!Go.call(t, s) || !qe(e[s], t[s])) return !1
    }
    return !0
}

function Ou(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e
}

function zu(e, t) {
    var n = Ou(e);
    e = 0;
    for (var r; n;) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length, e <= t && r >= t) return {
                node: n,
                offset: t - e
            };
            e = r
        }
        e: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Ou(n)
    }
}

function Lf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Lf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}

function Df() {
    for (var e = window, t = Js(); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = Js(e.document)
    }
    return t
}

function ya(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}

function eg(e) {
    var t = Df(),
        n = e.focusedElem,
        r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Lf(n.ownerDocument.documentElement, n)) {
        if (r !== null && ya(n)) {
            if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                e = e.getSelection();
                var s = n.textContent.length,
                    i = Math.min(r.start, s);
                r = r.end === void 0 ? i : Math.min(r.end, s), !e.extend && i > r && (s = r, r = i, i = s), s = zu(n, i);
                var o = zu(n, r);
                s && o && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(s.node, s.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)))
            }
        }
        for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
        });
        for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
    }
}
var tg = xt && "documentMode" in document && 11 >= document.documentMode,
    Mn = null,
    dl = null,
    br = null,
    fl = !1;

function Bu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    fl || Mn == null || Mn !== Js(r) || (r = Mn, "selectionStart" in r && ya(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }), br && Gr(br, r) || (br = r, r = ii(dl, "onSelect"), 0 < r.length && (t = new pa("onSelect", "select", null, t, n), e.push({
        event: t,
        listeners: r
    }), t.target = Mn)))
}

function ks(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
}
var Ln = {
        animationend: ks("Animation", "AnimationEnd"),
        animationiteration: ks("Animation", "AnimationIteration"),
        animationstart: ks("Animation", "AnimationStart"),
        transitionend: ks("Transition", "TransitionEnd")
    },
    yo = {},
    Rf = {};
xt && (Rf = document.createElement("div").style, "AnimationEvent" in window || (delete Ln.animationend.animation, delete Ln.animationiteration.animation, delete Ln.animationstart.animation), "TransitionEvent" in window || delete Ln.transitionend.transition);

function Oi(e) {
    if (yo[e]) return yo[e];
    if (!Ln[e]) return e;
    var t = Ln[e],
        n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Rf) return yo[e] = t[n];
    return e
}
var Vf = Oi("animationend"),
    _f = Oi("animationiteration"),
    Ff = Oi("animationstart"),
    If = Oi("transitionend"),
    Of = new Map,
    Uu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

function Kt(e, t) {
    Of.set(e, t), Nn(t, [e])
}
for (var vo = 0; vo < Uu.length; vo++) {
    var wo = Uu[vo],
        ng = wo.toLowerCase(),
        rg = wo[0].toUpperCase() + wo.slice(1);
    Kt(ng, "on" + rg)
}
Kt(Vf, "onAnimationEnd");
Kt(_f, "onAnimationIteration");
Kt(Ff, "onAnimationStart");
Kt("dblclick", "onDoubleClick");
Kt("focusin", "onFocus");
Kt("focusout", "onBlur");
Kt(If, "onTransitionEnd");
Xn("onMouseEnter", ["mouseout", "mouseover"]);
Xn("onMouseLeave", ["mouseout", "mouseover"]);
Xn("onPointerEnter", ["pointerout", "pointerover"]);
Xn("onPointerLeave", ["pointerout", "pointerover"]);
Nn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Nn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Nn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Nn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Nn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Nn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var jr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    sg = new Set("cancel close invalid load scroll toggle".split(" ").concat(jr));

function $u(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, n0(r, t, void 0, e), e.currentTarget = null
}

function zf(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n],
            s = r.event;
        r = r.listeners;
        e: {
            var i = void 0;
            if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var a = r[o],
                        u = a.instance,
                        c = a.currentTarget;
                    if (a = a.listener, u !== i && s.isPropagationStopped()) break e;
                    $u(s, a, c), i = u
                } else
                    for (o = 0; o < r.length; o++) {
                        if (a = r[o], u = a.instance, c = a.currentTarget, a = a.listener, u !== i && s.isPropagationStopped()) break e;
                        $u(s, a, c), i = u
                    }
        }
    }
    if (ei) throw e = ll, ei = !1, ll = null, e
}

function $(e, t) {
    var n = t[xl];
    n === void 0 && (n = t[xl] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Bf(t, e, 2, !1), n.add(r))
}

function So(e, t, n) {
    var r = 0;
    t && (r |= 4), Bf(n, e, r, t)
}
var Cs = "_reactListening" + Math.random().toString(36).slice(2);

function Kr(e) {
    if (!e[Cs]) {
        e[Cs] = !0, Kd.forEach(function(n) {
            n !== "selectionchange" && (sg.has(n) || So(n, !1, e), So(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Cs] || (t[Cs] = !0, So("selectionchange", !1, t))
    }
}

function Bf(e, t, n, r) {
    switch (kf(t)) {
        case 1:
            var s = y0;
            break;
        case 4:
            s = v0;
            break;
        default:
            s = ma
    }
    n = s.bind(null, t, n, e), s = void 0, !ol || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), r ? s !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
        passive: s
    }) : e.addEventListener(t, n, !1)
}

function No(e, t, n, r, s) {
    var i = r;
    if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
        if (r === null) return;
        var o = r.tag;
        if (o === 3 || o === 4) {
            var a = r.stateNode.containerInfo;
            if (a === s || a.nodeType === 8 && a.parentNode === s) break;
            if (o === 4)
                for (o = r.return; o !== null;) {
                    var u = o.tag;
                    if ((u === 3 || u === 4) && (u = o.stateNode.containerInfo, u === s || u.nodeType === 8 && u.parentNode === s)) return;
                    o = o.return
                }
            for (; a !== null;) {
                if (o = ln(a), o === null) return;
                if (u = o.tag, u === 5 || u === 6) {
                    r = i = o;
                    continue e
                }
                a = a.parentNode
            }
        }
        r = r.return
    }
    cf(function() {
        var c = i,
            d = ua(n),
            f = [];
        e: {
            var m = Of.get(e);
            if (m !== void 0) {
                var x = pa,
                    y = e;
                switch (e) {
                    case "keypress":
                        if (Bs(n) === 0) break e;
                    case "keydown":
                    case "keyup":
                        x = R0;
                        break;
                    case "focusin":
                        y = "focus", x = po;
                        break;
                    case "focusout":
                        y = "blur", x = po;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        x = po;
                        break;
                    case "click":
                        if (n.button === 2) break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        x = Mu;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        x = N0;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        x = F0;
                        break;
                    case Vf:
                    case _f:
                    case Ff:
                        x = C0;
                        break;
                    case If:
                        x = O0;
                        break;
                    case "scroll":
                        x = w0;
                        break;
                    case "wheel":
                        x = B0;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        x = T0;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        x = Du
                }
                var v = (t & 4) !== 0,
                    j = !v && e === "scroll",
                    g = v ? m !== null ? m + "Capture" : null : m;
                v = [];
                for (var h = c, p; h !== null;) {
                    p = h;
                    var w = p.stateNode;
                    if (p.tag === 5 && w !== null && (p = w, g !== null && (w = Br(h, g), w != null && v.push(Yr(h, w, p)))), j) break;
                    h = h.return
                }
                0 < v.length && (m = new x(m, y, null, n, d), f.push({
                    event: m,
                    listeners: v
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (m = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", m && n !== sl && (y = n.relatedTarget || n.fromElement) && (ln(y) || y[yt])) break e;
                if ((x || m) && (m = d.window === d ? d : (m = d.ownerDocument) ? m.defaultView || m.parentWindow : window, x ? (y = n.relatedTarget || n.toElement, x = c, y = y ? ln(y) : null, y !== null && (j = jn(y), y !== j || y.tag !== 5 && y.tag !== 6) && (y = null)) : (x = null, y = c), x !== y)) {
                    if (v = Mu, w = "onMouseLeave", g = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (v = Du, w = "onPointerLeave", g = "onPointerEnter", h = "pointer"), j = x == null ? m : Dn(x), p = y == null ? m : Dn(y), m = new v(w, h + "leave", x, n, d), m.target = j, m.relatedTarget = p, w = null, ln(d) === c && (v = new v(g, h + "enter", y, n, d), v.target = p, v.relatedTarget = j, w = v), j = w, x && y) t: {
                        for (v = x, g = y, h = 0, p = v; p; p = Tn(p)) h++;
                        for (p = 0, w = g; w; w = Tn(w)) p++;
                        for (; 0 < h - p;) v = Tn(v),
                        h--;
                        for (; 0 < p - h;) g = Tn(g),
                        p--;
                        for (; h--;) {
                            if (v === g || g !== null && v === g.alternate) break t;
                            v = Tn(v), g = Tn(g)
                        }
                        v = null
                    }
                    else v = null;
                    x !== null && Hu(f, m, x, v, !1), y !== null && j !== null && Hu(f, j, y, v, !0)
                }
            }
            e: {
                if (m = c ? Dn(c) : window, x = m.nodeName && m.nodeName.toLowerCase(), x === "select" || x === "input" && m.type === "file") var S = Y0;
                else if (_u(m))
                    if (Af) S = J0;
                    else {
                        S = X0;
                        var T = Q0
                    }
                else(x = m.nodeName) && x.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (S = Z0);
                if (S && (S = S(e, c))) {
                    bf(f, S, n, d);
                    break e
                }
                T && T(e, m, c),
                e === "focusout" && (T = m._wrapperState) && T.controlled && m.type === "number" && qo(m, "number", m.value)
            }
            switch (T = c ? Dn(c) : window, e) {
                case "focusin":
                    (_u(T) || T.contentEditable === "true") && (Mn = T, dl = c, br = null);
                    break;
                case "focusout":
                    br = dl = Mn = null;
                    break;
                case "mousedown":
                    fl = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    fl = !1, Bu(f, n, d);
                    break;
                case "selectionchange":
                    if (tg) break;
                case "keydown":
                case "keyup":
                    Bu(f, n, d)
            }
            var k;
            if (xa) e: {
                switch (e) {
                    case "compositionstart":
                        var C = "onCompositionStart";
                        break e;
                    case "compositionend":
                        C = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        C = "onCompositionUpdate";
                        break e
                }
                C = void 0
            }
            else An ? Tf(e, n) && (C = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (C = "onCompositionStart");C && (Pf && n.locale !== "ko" && (An || C !== "onCompositionStart" ? C === "onCompositionEnd" && An && (k = Cf()) : (At = d, ha = "value" in At ? At.value : At.textContent, An = !0)), T = ii(c, C), 0 < T.length && (C = new Lu(C, e, null, n, d), f.push({
                event: C,
                listeners: T
            }), k ? C.data = k : (k = Ef(n), k !== null && (C.data = k)))),
            (k = $0 ? H0(e, n) : W0(e, n)) && (c = ii(c, "onBeforeInput"), 0 < c.length && (d = new Lu("onBeforeInput", "beforeinput", null, n, d), f.push({
                event: d,
                listeners: c
            }), d.data = k))
        }
        zf(f, t)
    })
}

function Yr(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}

function ii(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
        var s = e,
            i = s.stateNode;
        s.tag === 5 && i !== null && (s = i, i = Br(e, n), i != null && r.unshift(Yr(e, i, s)), i = Br(e, t), i != null && r.push(Yr(e, i, s))), e = e.return
    }
    return r
}

function Tn(e) {
    if (e === null) return null;
    do e = e.return; while (e && e.tag !== 5);
    return e || null
}

function Hu(e, t, n, r, s) {
    for (var i = t._reactName, o = []; n !== null && n !== r;) {
        var a = n,
            u = a.alternate,
            c = a.stateNode;
        if (u !== null && u === r) break;
        a.tag === 5 && c !== null && (a = c, s ? (u = Br(n, i), u != null && o.unshift(Yr(n, u, a))) : s || (u = Br(n, i), u != null && o.push(Yr(n, u, a)))), n = n.return
    }
    o.length !== 0 && e.push({
        event: t,
        listeners: o
    })
}
var ig = /\r\n?/g,
    og = /\u0000|\uFFFD/g;

function Wu(e) {
    return (typeof e == "string" ? e : "" + e).replace(ig, `
`).replace(og, "")
}

function Ps(e, t, n) {
    if (t = Wu(t), Wu(e) !== t && n) throw Error(P(425))
}

function oi() {}
var ml = null,
    hl = null;

function pl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var gl = typeof setTimeout == "function" ? setTimeout : void 0,
    lg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Gu = typeof Promise == "function" ? Promise : void 0,
    ag = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gu < "u" ? function(e) {
        return Gu.resolve(null).then(e).catch(ug)
    } : gl;

function ug(e) {
    setTimeout(function() {
        throw e
    })
}

function jo(e, t) {
    var n = t,
        r = 0;
    do {
        var s = n.nextSibling;
        if (e.removeChild(n), s && s.nodeType === 8)
            if (n = s.data, n === "/$") {
                if (r === 0) {
                    e.removeChild(s), Hr(t);
                    return
                }
                r--
            } else n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = s
    } while (n);
    Hr(t)
}

function Vt(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
            if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
            if (t === "/$") return null
        }
    }
    return e
}

function Ku(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0) return e;
                t--
            } else n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var ur = Math.random().toString(36).slice(2),
    st = "__reactFiber$" + ur,
    Qr = "__reactProps$" + ur,
    yt = "__reactContainer$" + ur,
    xl = "__reactEvents$" + ur,
    cg = "__reactListeners$" + ur,
    dg = "__reactHandles$" + ur;

function ln(e) {
    var t = e[st];
    if (t) return t;
    for (var n = e.parentNode; n;) {
        if (t = n[yt] || n[st]) {
            if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                for (e = Ku(e); e !== null;) {
                    if (n = e[st]) return n;
                    e = Ku(e)
                }
            return t
        }
        e = n, n = e.parentNode
    }
    return null
}

function as(e) {
    return e = e[st] || e[yt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}

function Dn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(P(33))
}

function zi(e) {
    return e[Qr] || null
}
var yl = [],
    Rn = -1;

function Yt(e) {
    return {
        current: e
    }
}

function H(e) {
    0 > Rn || (e.current = yl[Rn], yl[Rn] = null, Rn--)
}

function B(e, t) {
    Rn++, yl[Rn] = e.current, e.current = t
}
var $t = {},
    ye = Yt($t),
    Pe = Yt(!1),
    pn = $t;

function Zn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return $t;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var s = {},
        i;
    for (i in n) s[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = s), s
}

function Te(e) {
    return e = e.childContextTypes, e != null
}

function li() {
    H(Pe), H(ye)
}

function Yu(e, t, n) {
    if (ye.current !== $t) throw Error(P(168));
    B(ye, t), B(Pe, n)
}

function Uf(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var s in r)
        if (!(s in t)) throw Error(P(108, Qp(e) || "Unknown", s));
    return Z({}, n, r)
}

function ai(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || $t, pn = ye.current, B(ye, e), B(Pe, Pe.current), !0
}

function Qu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(P(169));
    n ? (e = Uf(e, t, pn), r.__reactInternalMemoizedMergedChildContext = e, H(Pe), H(ye), B(ye, e)) : H(Pe), B(Pe, n)
}
var ut = null,
    Bi = !1,
    ko = !1;

function $f(e) {
    ut === null ? ut = [e] : ut.push(e)
}

function fg(e) {
    Bi = !0, $f(e)
}

function Qt() {
    if (!ko && ut !== null) {
        ko = !0;
        var e = 0,
            t = O;
        try {
            var n = ut;
            for (O = 1; e < n.length; e++) {
                var r = n[e];
                do r = r(!0); while (r !== null)
            }
            ut = null, Bi = !1
        } catch (s) {
            throw ut !== null && (ut = ut.slice(e + 1)), hf(ca, Qt), s
        } finally {
            O = t, ko = !1
        }
    }
    return null
}
var Vn = [],
    _n = 0,
    ui = null,
    ci = 0,
    Be = [],
    Ue = 0,
    gn = null,
    ct = 1,
    dt = "";

function tn(e, t) {
    Vn[_n++] = ci, Vn[_n++] = ui, ui = e, ci = t
}

function Hf(e, t, n) {
    Be[Ue++] = ct, Be[Ue++] = dt, Be[Ue++] = gn, gn = e;
    var r = ct;
    e = dt;
    var s = 32 - Ze(r) - 1;
    r &= ~(1 << s), n += 1;
    var i = 32 - Ze(t) + s;
    if (30 < i) {
        var o = s - s % 5;
        i = (r & (1 << o) - 1).toString(32), r >>= o, s -= o, ct = 1 << 32 - Ze(t) + s | n << s | r, dt = i + e
    } else ct = 1 << i | n << s | r, dt = e
}

function va(e) {
    e.return !== null && (tn(e, 1), Hf(e, 1, 0))
}

function wa(e) {
    for (; e === ui;) ui = Vn[--_n], Vn[_n] = null, ci = Vn[--_n], Vn[_n] = null;
    for (; e === gn;) gn = Be[--Ue], Be[Ue] = null, dt = Be[--Ue], Be[Ue] = null, ct = Be[--Ue], Be[Ue] = null
}
var De = null,
    Le = null,
    G = !1,
    Xe = null;

function Wf(e, t) {
    var n = $e(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
}

function Xu(e, t) {
    switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, De = e, Le = Vt(t.firstChild), !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, De = e, Le = null, !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t, t !== null ? (n = gn !== null ? {
                id: ct,
                overflow: dt
            } : null, e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            }, n = $e(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, De = e, Le = null, !0) : !1;
        default:
            return !1
    }
}

function vl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}

function wl(e) {
    if (G) {
        var t = Le;
        if (t) {
            var n = t;
            if (!Xu(e, t)) {
                if (vl(e)) throw Error(P(418));
                t = Vt(n.nextSibling);
                var r = De;
                t && Xu(e, t) ? Wf(r, n) : (e.flags = e.flags & -4097 | 2, G = !1, De = e)
            }
        } else {
            if (vl(e)) throw Error(P(418));
            e.flags = e.flags & -4097 | 2, G = !1, De = e
        }
    }
}

function Zu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
    De = e
}

function Ts(e) {
    if (e !== De) return !1;
    if (!G) return Zu(e), G = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !pl(e.type, e.memoizedProps)), t && (t = Le)) {
        if (vl(e)) throw Gf(), Error(P(418));
        for (; t;) Wf(e, t), t = Vt(t.nextSibling)
    }
    if (Zu(e), e.tag === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(P(317));
        e: {
            for (e = e.nextSibling, t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            Le = Vt(e.nextSibling);
                            break e
                        }
                        t--
                    } else n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            Le = null
        }
    } else Le = De ? Vt(e.stateNode.nextSibling) : null;
    return !0
}

function Gf() {
    for (var e = Le; e;) e = Vt(e.nextSibling)
}

function Jn() {
    Le = De = null, G = !1
}

function Sa(e) {
    Xe === null ? Xe = [e] : Xe.push(e)
}
var mg = Nt.ReactCurrentBatchConfig;

function pr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner, n) {
                if (n.tag !== 1) throw Error(P(309));
                var r = n.stateNode
            }
            if (!r) throw Error(P(147, e));
            var s = r,
                i = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
                var a = s.refs;
                o === null ? delete a[i] : a[i] = o
            }, t._stringRef = i, t)
        }
        if (typeof e != "string") throw Error(P(284));
        if (!n._owner) throw Error(P(290, e))
    }
    return e
}

function Es(e, t) {
    throw e = Object.prototype.toString.call(t), Error(P(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}

function Ju(e) {
    var t = e._init;
    return t(e._payload)
}

function Kf(e) {
    function t(g, h) {
        if (e) {
            var p = g.deletions;
            p === null ? (g.deletions = [h], g.flags |= 16) : p.push(h)
        }
    }

    function n(g, h) {
        if (!e) return null;
        for (; h !== null;) t(g, h), h = h.sibling;
        return null
    }

    function r(g, h) {
        for (g = new Map; h !== null;) h.key !== null ? g.set(h.key, h) : g.set(h.index, h), h = h.sibling;
        return g
    }

    function s(g, h) {
        return g = Ot(g, h), g.index = 0, g.sibling = null, g
    }

    function i(g, h, p) {
        return g.index = p, e ? (p = g.alternate, p !== null ? (p = p.index, p < h ? (g.flags |= 2, h) : p) : (g.flags |= 2, h)) : (g.flags |= 1048576, h)
    }

    function o(g) {
        return e && g.alternate === null && (g.flags |= 2), g
    }

    function a(g, h, p, w) {
        return h === null || h.tag !== 6 ? (h = Mo(p, g.mode, w), h.return = g, h) : (h = s(h, p), h.return = g, h)
    }

    function u(g, h, p, w) {
        var S = p.type;
        return S === bn ? d(g, h, p.props.children, w, p.key) : h !== null && (h.elementType === S || typeof S == "object" && S !== null && S.$$typeof === Ct && Ju(S) === h.type) ? (w = s(h, p.props), w.ref = pr(g, h, p), w.return = g, w) : (w = Ys(p.type, p.key, p.props, null, g.mode, w), w.ref = pr(g, h, p), w.return = g, w)
    }

    function c(g, h, p, w) {
        return h === null || h.tag !== 4 || h.stateNode.containerInfo !== p.containerInfo || h.stateNode.implementation !== p.implementation ? (h = Lo(p, g.mode, w), h.return = g, h) : (h = s(h, p.children || []), h.return = g, h)
    }

    function d(g, h, p, w, S) {
        return h === null || h.tag !== 7 ? (h = mn(p, g.mode, w, S), h.return = g, h) : (h = s(h, p), h.return = g, h)
    }

    function f(g, h, p) {
        if (typeof h == "string" && h !== "" || typeof h == "number") return h = Mo("" + h, g.mode, p), h.return = g, h;
        if (typeof h == "object" && h !== null) {
            switch (h.$$typeof) {
                case xs:
                    return p = Ys(h.type, h.key, h.props, null, g.mode, p), p.ref = pr(g, null, h), p.return = g, p;
                case En:
                    return h = Lo(h, g.mode, p), h.return = g, h;
                case Ct:
                    var w = h._init;
                    return f(g, w(h._payload), p)
            }
            if (Sr(h) || cr(h)) return h = mn(h, g.mode, p, null), h.return = g, h;
            Es(g, h)
        }
        return null
    }

    function m(g, h, p, w) {
        var S = h !== null ? h.key : null;
        if (typeof p == "string" && p !== "" || typeof p == "number") return S !== null ? null : a(g, h, "" + p, w);
        if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
                case xs:
                    return p.key === S ? u(g, h, p, w) : null;
                case En:
                    return p.key === S ? c(g, h, p, w) : null;
                case Ct:
                    return S = p._init, m(g, h, S(p._payload), w)
            }
            if (Sr(p) || cr(p)) return S !== null ? null : d(g, h, p, w, null);
            Es(g, p)
        }
        return null
    }

    function x(g, h, p, w, S) {
        if (typeof w == "string" && w !== "" || typeof w == "number") return g = g.get(p) || null, a(h, g, "" + w, S);
        if (typeof w == "object" && w !== null) {
            switch (w.$$typeof) {
                case xs:
                    return g = g.get(w.key === null ? p : w.key) || null, u(h, g, w, S);
                case En:
                    return g = g.get(w.key === null ? p : w.key) || null, c(h, g, w, S);
                case Ct:
                    var T = w._init;
                    return x(g, h, p, T(w._payload), S)
            }
            if (Sr(w) || cr(w)) return g = g.get(p) || null, d(h, g, w, S, null);
            Es(h, w)
        }
        return null
    }

    function y(g, h, p, w) {
        for (var S = null, T = null, k = h, C = h = 0, A = null; k !== null && C < p.length; C++) {
            k.index > C ? (A = k, k = null) : A = k.sibling;
            var M = m(g, k, p[C], w);
            if (M === null) {
                k === null && (k = A);
                break
            }
            e && k && M.alternate === null && t(g, k), h = i(M, h, C), T === null ? S = M : T.sibling = M, T = M, k = A
        }
        if (C === p.length) return n(g, k), G && tn(g, C), S;
        if (k === null) {
            for (; C < p.length; C++) k = f(g, p[C], w), k !== null && (h = i(k, h, C), T === null ? S = k : T.sibling = k, T = k);
            return G && tn(g, C), S
        }
        for (k = r(g, k); C < p.length; C++) A = x(k, g, C, p[C], w), A !== null && (e && A.alternate !== null && k.delete(A.key === null ? C : A.key), h = i(A, h, C), T === null ? S = A : T.sibling = A, T = A);
        return e && k.forEach(function(K) {
            return t(g, K)
        }), G && tn(g, C), S
    }

    function v(g, h, p, w) {
        var S = cr(p);
        if (typeof S != "function") throw Error(P(150));
        if (p = S.call(p), p == null) throw Error(P(151));
        for (var T = S = null, k = h, C = h = 0, A = null, M = p.next(); k !== null && !M.done; C++, M = p.next()) {
            k.index > C ? (A = k, k = null) : A = k.sibling;
            var K = m(g, k, M.value, w);
            if (K === null) {
                k === null && (k = A);
                break
            }
            e && k && K.alternate === null && t(g, k), h = i(K, h, C), T === null ? S = K : T.sibling = K, T = K, k = A
        }
        if (M.done) return n(g, k), G && tn(g, C), S;
        if (k === null) {
            for (; !M.done; C++, M = p.next()) M = f(g, M.value, w), M !== null && (h = i(M, h, C), T === null ? S = M : T.sibling = M, T = M);
            return G && tn(g, C), S
        }
        for (k = r(g, k); !M.done; C++, M = p.next()) M = x(k, g, C, M.value, w), M !== null && (e && M.alternate !== null && k.delete(M.key === null ? C : M.key), h = i(M, h, C), T === null ? S = M : T.sibling = M, T = M);
        return e && k.forEach(function(J) {
            return t(g, J)
        }), G && tn(g, C), S
    }

    function j(g, h, p, w) {
        if (typeof p == "object" && p !== null && p.type === bn && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
                case xs:
                    e: {
                        for (var S = p.key, T = h; T !== null;) {
                            if (T.key === S) {
                                if (S = p.type, S === bn) {
                                    if (T.tag === 7) {
                                        n(g, T.sibling), h = s(T, p.props.children), h.return = g, g = h;
                                        break e
                                    }
                                } else if (T.elementType === S || typeof S == "object" && S !== null && S.$$typeof === Ct && Ju(S) === T.type) {
                                    n(g, T.sibling), h = s(T, p.props), h.ref = pr(g, T, p), h.return = g, g = h;
                                    break e
                                }
                                n(g, T);
                                break
                            } else t(g, T);
                            T = T.sibling
                        }
                        p.type === bn ? (h = mn(p.props.children, g.mode, w, p.key), h.return = g, g = h) : (w = Ys(p.type, p.key, p.props, null, g.mode, w), w.ref = pr(g, h, p), w.return = g, g = w)
                    }
                    return o(g);
                case En:
                    e: {
                        for (T = p.key; h !== null;) {
                            if (h.key === T)
                                if (h.tag === 4 && h.stateNode.containerInfo === p.containerInfo && h.stateNode.implementation === p.implementation) {
                                    n(g, h.sibling), h = s(h, p.children || []), h.return = g, g = h;
                                    break e
                                } else {
                                    n(g, h);
                                    break
                                }
                            else t(g, h);
                            h = h.sibling
                        }
                        h = Lo(p, g.mode, w),
                        h.return = g,
                        g = h
                    }
                    return o(g);
                case Ct:
                    return T = p._init, j(g, h, T(p._payload), w)
            }
            if (Sr(p)) return y(g, h, p, w);
            if (cr(p)) return v(g, h, p, w);
            Es(g, p)
        }
        return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p, h !== null && h.tag === 6 ? (n(g, h.sibling), h = s(h, p), h.return = g, g = h) : (n(g, h), h = Mo(p, g.mode, w), h.return = g, g = h), o(g)) : n(g, h)
    }
    return j
}
var qn = Kf(!0),
    Yf = Kf(!1),
    di = Yt(null),
    fi = null,
    Fn = null,
    Na = null;

function ja() {
    Na = Fn = fi = null
}

function ka(e) {
    var t = di.current;
    H(di), e._currentValue = t
}

function Sl(e, t, n) {
    for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
        e = e.return
    }
}

function Yn(e, t) {
    fi = e, Na = Fn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ce = !0), e.firstContext = null)
}

function We(e) {
    var t = e._currentValue;
    if (Na !== e)
        if (e = {
                context: e,
                memoizedValue: t,
                next: null
            }, Fn === null) {
            if (fi === null) throw Error(P(308));
            Fn = e, fi.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else Fn = Fn.next = e;
    return t
}
var an = null;

function Ca(e) {
    an === null ? an = [e] : an.push(e)
}

function Qf(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n, Ca(t)) : (n.next = s.next, s.next = n), t.interleaved = n, vt(e, r)
}

function vt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var Pt = !1;

function Pa(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}

function Xf(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}

function mt(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}

function _t(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, I & 2) {
        var s = r.pending;
        return s === null ? t.next = t : (t.next = s.next, s.next = t), r.pending = t, vt(e, n)
    }
    return s = r.interleaved, s === null ? (t.next = t, Ca(r)) : (t.next = s.next, s.next = t), r.interleaved = t, vt(e, n)
}

function Us(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, da(e, n)
    }
}

function qu(e, t) {
    var n = e.updateQueue,
        r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
        var s = null,
            i = null;
        if (n = n.firstBaseUpdate, n !== null) {
            do {
                var o = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                i === null ? s = i = o : i = i.next = o, n = n.next
            } while (n !== null);
            i === null ? s = i = t : i = i.next = t
        } else s = i = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: s,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        }, e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
}

function mi(e, t, n, r) {
    var s = e.updateQueue;
    Pt = !1;
    var i = s.firstBaseUpdate,
        o = s.lastBaseUpdate,
        a = s.shared.pending;
    if (a !== null) {
        s.shared.pending = null;
        var u = a,
            c = u.next;
        u.next = null, o === null ? i = c : o.next = c, o = u;
        var d = e.alternate;
        d !== null && (d = d.updateQueue, a = d.lastBaseUpdate, a !== o && (a === null ? d.firstBaseUpdate = c : a.next = c, d.lastBaseUpdate = u))
    }
    if (i !== null) {
        var f = s.baseState;
        o = 0, d = c = u = null, a = i;
        do {
            var m = a.lane,
                x = a.eventTime;
            if ((r & m) === m) {
                d !== null && (d = d.next = {
                    eventTime: x,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var y = e,
                        v = a;
                    switch (m = t, x = n, v.tag) {
                        case 1:
                            if (y = v.payload, typeof y == "function") {
                                f = y.call(x, f, m);
                                break e
                            }
                            f = y;
                            break e;
                        case 3:
                            y.flags = y.flags & -65537 | 128;
                        case 0:
                            if (y = v.payload, m = typeof y == "function" ? y.call(x, f, m) : y, m == null) break e;
                            f = Z({}, f, m);
                            break e;
                        case 2:
                            Pt = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64, m = s.effects, m === null ? s.effects = [a] : m.push(a))
            } else x = {
                eventTime: x,
                lane: m,
                tag: a.tag,
                payload: a.payload,
                callback: a.callback,
                next: null
            }, d === null ? (c = d = x, u = f) : d = d.next = x, o |= m;
            if (a = a.next, a === null) {
                if (a = s.shared.pending, a === null) break;
                m = a, a = m.next, m.next = null, s.lastBaseUpdate = m, s.shared.pending = null
            }
        } while (!0);
        if (d === null && (u = f), s.baseState = u, s.firstBaseUpdate = c, s.lastBaseUpdate = d, t = s.shared.interleaved, t !== null) {
            s = t;
            do o |= s.lane, s = s.next; while (s !== t)
        } else i === null && (s.shared.lanes = 0);
        yn |= o, e.lanes = o, e.memoizedState = f
    }
}

function ec(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t],
                s = r.callback;
            if (s !== null) {
                if (r.callback = null, r = n, typeof s != "function") throw Error(P(191, s));
                s.call(r)
            }
        }
}
var us = {},
    ot = Yt(us),
    Xr = Yt(us),
    Zr = Yt(us);

function un(e) {
    if (e === us) throw Error(P(174));
    return e
}

function Ta(e, t) {
    switch (B(Zr, t), B(Xr, e), B(ot, us), e = t.nodeType, e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : tl(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = tl(t, e)
    }
    H(ot), B(ot, t)
}

function er() {
    H(ot), H(Xr), H(Zr)
}

function Zf(e) {
    un(Zr.current);
    var t = un(ot.current),
        n = tl(t, e.type);
    t !== n && (B(Xr, e), B(ot, n))
}

function Ea(e) {
    Xr.current === e && (H(ot), H(Xr))
}
var Y = Yt(0);

function hi(e) {
    for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128) return t
        } else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return null;
            t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
    }
    return null
}
var Co = [];

function ba() {
    for (var e = 0; e < Co.length; e++) Co[e]._workInProgressVersionPrimary = null;
    Co.length = 0
}
var $s = Nt.ReactCurrentDispatcher,
    Po = Nt.ReactCurrentBatchConfig,
    xn = 0,
    X = null,
    oe = null,
    ue = null,
    pi = !1,
    Ar = !1,
    Jr = 0,
    hg = 0;

function he() {
    throw Error(P(321))
}

function Aa(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!qe(e[n], t[n])) return !1;
    return !0
}

function Ma(e, t, n, r, s, i) {
    if (xn = i, X = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, $s.current = e === null || e.memoizedState === null ? yg : vg, e = n(r, s), Ar) {
        i = 0;
        do {
            if (Ar = !1, Jr = 0, 25 <= i) throw Error(P(301));
            i += 1, ue = oe = null, t.updateQueue = null, $s.current = wg, e = n(r, s)
        } while (Ar)
    }
    if ($s.current = gi, t = oe !== null && oe.next !== null, xn = 0, ue = oe = X = null, pi = !1, t) throw Error(P(300));
    return e
}

function La() {
    var e = Jr !== 0;
    return Jr = 0, e
}

function rt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return ue === null ? X.memoizedState = ue = e : ue = ue.next = e, ue
}

function Ge() {
    if (oe === null) {
        var e = X.alternate;
        e = e !== null ? e.memoizedState : null
    } else e = oe.next;
    var t = ue === null ? X.memoizedState : ue.next;
    if (t !== null) ue = t, oe = e;
    else {
        if (e === null) throw Error(P(310));
        oe = e, e = {
            memoizedState: oe.memoizedState,
            baseState: oe.baseState,
            baseQueue: oe.baseQueue,
            queue: oe.queue,
            next: null
        }, ue === null ? X.memoizedState = ue = e : ue = ue.next = e
    }
    return ue
}

function qr(e, t) {
    return typeof t == "function" ? t(e) : t
}

function To(e) {
    var t = Ge(),
        n = t.queue;
    if (n === null) throw Error(P(311));
    n.lastRenderedReducer = e;
    var r = oe,
        s = r.baseQueue,
        i = n.pending;
    if (i !== null) {
        if (s !== null) {
            var o = s.next;
            s.next = i.next, i.next = o
        }
        r.baseQueue = s = i, n.pending = null
    }
    if (s !== null) {
        i = s.next, r = r.baseState;
        var a = o = null,
            u = null,
            c = i;
        do {
            var d = c.lane;
            if ((xn & d) === d) u !== null && (u = u.next = {
                lane: 0,
                action: c.action,
                hasEagerState: c.hasEagerState,
                eagerState: c.eagerState,
                next: null
            }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
            else {
                var f = {
                    lane: d,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null
                };
                u === null ? (a = u = f, o = r) : u = u.next = f, X.lanes |= d, yn |= d
            }
            c = c.next
        } while (c !== null && c !== i);
        u === null ? o = r : u.next = a, qe(r, t.memoizedState) || (Ce = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = u, n.lastRenderedState = r
    }
    if (e = n.interleaved, e !== null) {
        s = e;
        do i = s.lane, X.lanes |= i, yn |= i, s = s.next; while (s !== e)
    } else s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}

function Eo(e) {
    var t = Ge(),
        n = t.queue;
    if (n === null) throw Error(P(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
        s = n.pending,
        i = t.memoizedState;
    if (s !== null) {
        n.pending = null;
        var o = s = s.next;
        do i = e(i, o.action), o = o.next; while (o !== s);
        qe(i, t.memoizedState) || (Ce = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i
    }
    return [i, r]
}

function Jf() {}

function qf(e, t) {
    var n = X,
        r = Ge(),
        s = t(),
        i = !qe(r.memoizedState, s);
    if (i && (r.memoizedState = s, Ce = !0), r = r.queue, Da(nm.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || ue !== null && ue.memoizedState.tag & 1) {
        if (n.flags |= 2048, es(9, tm.bind(null, n, r, s, t), void 0, null), ce === null) throw Error(P(349));
        xn & 30 || em(n, t, s)
    }
    return s
}

function em(e, t, n) {
    e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
    }, t = X.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, X.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
}

function tm(e, t, n, r) {
    t.value = n, t.getSnapshot = r, rm(t) && sm(e)
}

function nm(e, t, n) {
    return n(function() {
        rm(t) && sm(e)
    })
}

function rm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !qe(e, n)
    } catch {
        return !0
    }
}

function sm(e) {
    var t = vt(e, 1);
    t !== null && Je(t, e, 1, -1)
}

function tc(e) {
    var t = rt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: qr,
        lastRenderedState: e
    }, t.queue = e, e = e.dispatch = xg.bind(null, X, e), [t.memoizedState, e]
}

function es(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    }, t = X.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, X.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
}

function im() {
    return Ge().memoizedState
}

function Hs(e, t, n, r) {
    var s = rt();
    X.flags |= e, s.memoizedState = es(1 | t, n, void 0, r === void 0 ? null : r)
}

function Ui(e, t, n, r) {
    var s = Ge();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (oe !== null) {
        var o = oe.memoizedState;
        if (i = o.destroy, r !== null && Aa(r, o.deps)) {
            s.memoizedState = es(t, n, i, r);
            return
        }
    }
    X.flags |= e, s.memoizedState = es(1 | t, n, i, r)
}

function nc(e, t) {
    return Hs(8390656, 8, e, t)
}

function Da(e, t) {
    return Ui(2048, 8, e, t)
}

function om(e, t) {
    return Ui(4, 2, e, t)
}

function lm(e, t) {
    return Ui(4, 4, e, t)
}

function am(e, t) {
    if (typeof t == "function") return e = e(), t(e),
        function() {
            t(null)
        };
    if (t != null) return e = e(), t.current = e,
        function() {
            t.current = null
        }
}

function um(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ui(4, 4, am.bind(null, t, e), n)
}

function Ra() {}

function cm(e, t) {
    var n = Ge();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Aa(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
}

function dm(e, t) {
    var n = Ge();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Aa(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
}

function fm(e, t, n) {
    return xn & 21 ? (qe(n, t) || (n = xf(), X.lanes |= n, yn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ce = !0), e.memoizedState = n)
}

function pg(e, t) {
    var n = O;
    O = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Po.transition;
    Po.transition = {};
    try {
        e(!1), t()
    } finally {
        O = n, Po.transition = r
    }
}

function mm() {
    return Ge().memoizedState
}

function gg(e, t, n) {
    var r = It(e);
    if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, hm(e)) pm(t, n);
    else if (n = Qf(e, t, n, r), n !== null) {
        var s = Se();
        Je(n, e, r, s), gm(n, t, r)
    }
}

function xg(e, t, n) {
    var r = It(e),
        s = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
    if (hm(e)) pm(t, s);
    else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
            var o = t.lastRenderedState,
                a = i(o, n);
            if (s.hasEagerState = !0, s.eagerState = a, qe(a, o)) {
                var u = t.interleaved;
                u === null ? (s.next = s, Ca(t)) : (s.next = u.next, u.next = s), t.interleaved = s;
                return
            }
        } catch {} finally {}
        n = Qf(e, t, s, r), n !== null && (s = Se(), Je(n, e, r, s), gm(n, t, r))
    }
}

function hm(e) {
    var t = e.alternate;
    return e === X || t !== null && t === X
}

function pm(e, t) {
    Ar = pi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
}

function gm(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, da(e, n)
    }
}
var gi = {
        readContext: We,
        useCallback: he,
        useContext: he,
        useEffect: he,
        useImperativeHandle: he,
        useInsertionEffect: he,
        useLayoutEffect: he,
        useMemo: he,
        useReducer: he,
        useRef: he,
        useState: he,
        useDebugValue: he,
        useDeferredValue: he,
        useTransition: he,
        useMutableSource: he,
        useSyncExternalStore: he,
        useId: he,
        unstable_isNewReconciler: !1
    },
    yg = {
        readContext: We,
        useCallback: function(e, t) {
            return rt().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: We,
        useEffect: nc,
        useImperativeHandle: function(e, t, n) {
            return n = n != null ? n.concat([e]) : null, Hs(4194308, 4, am.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Hs(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return Hs(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = rt();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        },
        useReducer: function(e, t, n) {
            var r = rt();
            return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, r.queue = e, e = e.dispatch = gg.bind(null, X, e), [r.memoizedState, e]
        },
        useRef: function(e) {
            var t = rt();
            return e = {
                current: e
            }, t.memoizedState = e
        },
        useState: tc,
        useDebugValue: Ra,
        useDeferredValue: function(e) {
            return rt().memoizedState = e
        },
        useTransition: function() {
            var e = tc(!1),
                t = e[0];
            return e = pg.bind(null, e[1]), rt().memoizedState = e, [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var r = X,
                s = rt();
            if (G) {
                if (n === void 0) throw Error(P(407));
                n = n()
            } else {
                if (n = t(), ce === null) throw Error(P(349));
                xn & 30 || em(r, t, n)
            }
            s.memoizedState = n;
            var i = {
                value: n,
                getSnapshot: t
            };
            return s.queue = i, nc(nm.bind(null, r, i, e), [e]), r.flags |= 2048, es(9, tm.bind(null, r, i, n, t), void 0, null), n
        },
        useId: function() {
            var e = rt(),
                t = ce.identifierPrefix;
            if (G) {
                var n = dt,
                    r = ct;
                n = (r & ~(1 << 32 - Ze(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Jr++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = hg++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    },
    vg = {
        readContext: We,
        useCallback: cm,
        useContext: We,
        useEffect: Da,
        useImperativeHandle: um,
        useInsertionEffect: om,
        useLayoutEffect: lm,
        useMemo: dm,
        useReducer: To,
        useRef: im,
        useState: function() {
            return To(qr)
        },
        useDebugValue: Ra,
        useDeferredValue: function(e) {
            var t = Ge();
            return fm(t, oe.memoizedState, e)
        },
        useTransition: function() {
            var e = To(qr)[0],
                t = Ge().memoizedState;
            return [e, t]
        },
        useMutableSource: Jf,
        useSyncExternalStore: qf,
        useId: mm,
        unstable_isNewReconciler: !1
    },
    wg = {
        readContext: We,
        useCallback: cm,
        useContext: We,
        useEffect: Da,
        useImperativeHandle: um,
        useInsertionEffect: om,
        useLayoutEffect: lm,
        useMemo: dm,
        useReducer: Eo,
        useRef: im,
        useState: function() {
            return Eo(qr)
        },
        useDebugValue: Ra,
        useDeferredValue: function(e) {
            var t = Ge();
            return oe === null ? t.memoizedState = e : fm(t, oe.memoizedState, e)
        },
        useTransition: function() {
            var e = Eo(qr)[0],
                t = Ge().memoizedState;
            return [e, t]
        },
        useMutableSource: Jf,
        useSyncExternalStore: qf,
        useId: mm,
        unstable_isNewReconciler: !1
    };

function Ye(e, t) {
    if (e && e.defaultProps) {
        t = Z({}, t), e = e.defaultProps;
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}

function Nl(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : Z({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
}
var $i = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? jn(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Se(),
            s = It(e),
            i = mt(r, s);
        i.payload = t, n != null && (i.callback = n), t = _t(e, i, s), t !== null && (Je(t, e, s, r), Us(t, e, s))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Se(),
            s = It(e),
            i = mt(r, s);
        i.tag = 1, i.payload = t, n != null && (i.callback = n), t = _t(e, i, s), t !== null && (Je(t, e, s, r), Us(t, e, s))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Se(),
            r = It(e),
            s = mt(n, r);
        s.tag = 2, t != null && (s.callback = t), t = _t(e, s, r), t !== null && (Je(t, e, r, n), Us(t, e, r))
    }
};

function rc(e, t, n, r, s, i, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !Gr(n, r) || !Gr(s, i) : !0
}

function xm(e, t, n) {
    var r = !1,
        s = $t,
        i = t.contextType;
    return typeof i == "object" && i !== null ? i = We(i) : (s = Te(t) ? pn : ye.current, r = t.contextTypes, i = (r = r != null) ? Zn(e, s) : $t), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = $i, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = s, e.__reactInternalMemoizedMaskedChildContext = i), t
}

function sc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && $i.enqueueReplaceState(t, t.state, null)
}

function jl(e, t, n, r) {
    var s = e.stateNode;
    s.props = n, s.state = e.memoizedState, s.refs = {}, Pa(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? s.context = We(i) : (i = Te(t) ? pn : ye.current, s.context = Zn(e, i)), s.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Nl(e, t, i, n), s.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), t !== s.state && $i.enqueueReplaceState(s, s.state, null), mi(e, n, s, r), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308)
}

function tr(e, t) {
    try {
        var n = "",
            r = t;
        do n += Yp(r), r = r.return; while (r);
        var s = n
    } catch (i) {
        s = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: e,
        source: t,
        stack: s,
        digest: null
    }
}

function bo(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ? ? null,
        digest: t ? ? null
    }
}

function kl(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var Sg = typeof WeakMap == "function" ? WeakMap : Map;

function ym(e, t, n) {
    n = mt(-1, n), n.tag = 3, n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        yi || (yi = !0, Rl = r), kl(e, t)
    }, n
}

function vm(e, t, n) {
    n = mt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var s = t.value;
        n.payload = function() {
            return r(s)
        }, n.callback = function() {
            kl(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        kl(e, t), typeof r != "function" && (Ft === null ? Ft = new Set([this]) : Ft.add(this));
        var o = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : ""
        })
    }), n
}

function ic(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new Sg;
        var s = new Set;
        r.set(t, s)
    } else s = r.get(t), s === void 0 && (s = new Set, r.set(t, s));
    s.has(n) || (s.add(n), e = Vg.bind(null, e, t, n), t.then(e, e))
}

function oc(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
        e = e.return
    } while (e !== null);
    return null
}

function lc(e, t, n, r, s) {
    return e.mode & 1 ? (e.flags |= 65536, e.lanes = s, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = mt(-1, 1), t.tag = 2, _t(n, t, 1))), n.lanes |= 1), e)
}
var Ng = Nt.ReactCurrentOwner,
    Ce = !1;

function we(e, t, n, r) {
    t.child = e === null ? Yf(t, null, n, r) : qn(t, e.child, n, r)
}

function ac(e, t, n, r, s) {
    n = n.render;
    var i = t.ref;
    return Yn(t, s), r = Ma(e, t, n, r, i, s), n = La(), e !== null && !Ce ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, wt(e, t, s)) : (G && n && va(t), t.flags |= 1, we(e, t, r, s), t.child)
}

function uc(e, t, n, r, s) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && !Ua(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, wm(e, t, i, r, s)) : (e = Ys(n.type, null, r, t, t.mode, s), e.ref = t.ref, e.return = t, t.child = e)
    }
    if (i = e.child, !(e.lanes & s)) {
        var o = i.memoizedProps;
        if (n = n.compare, n = n !== null ? n : Gr, n(o, r) && e.ref === t.ref) return wt(e, t, s)
    }
    return t.flags |= 1, e = Ot(i, r), e.ref = t.ref, e.return = t, t.child = e
}

function wm(e, t, n, r, s) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (Gr(i, r) && e.ref === t.ref)
            if (Ce = !1, t.pendingProps = r = i, (e.lanes & s) !== 0) e.flags & 131072 && (Ce = !0);
            else return t.lanes = e.lanes, wt(e, t, s)
    }
    return Cl(e, t, n, r, s)
}

function Sm(e, t, n) {
    var r = t.pendingProps,
        s = r.children,
        i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1)) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, B(On, Me), Me |= n;
        else {
            if (!(n & 1073741824)) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, B(On, Me), Me |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, r = i !== null ? i.baseLanes : n, B(On, Me), Me |= r
        }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, B(On, Me), Me |= r;
    return we(e, t, s, n), t.child
}

function Nm(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
}

function Cl(e, t, n, r, s) {
    var i = Te(n) ? pn : ye.current;
    return i = Zn(t, i), Yn(t, s), n = Ma(e, t, n, r, i, s), r = La(), e !== null && !Ce ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, wt(e, t, s)) : (G && r && va(t), t.flags |= 1, we(e, t, n, s), t.child)
}

function cc(e, t, n, r, s) {
    if (Te(n)) {
        var i = !0;
        ai(t)
    } else i = !1;
    if (Yn(t, s), t.stateNode === null) Ws(e, t), xm(t, n, r), jl(t, n, r, s), r = !0;
    else if (e === null) {
        var o = t.stateNode,
            a = t.memoizedProps;
        o.props = a;
        var u = o.context,
            c = n.contextType;
        typeof c == "object" && c !== null ? c = We(c) : (c = Te(n) ? pn : ye.current, c = Zn(t, c));
        var d = n.getDerivedStateFromProps,
            f = typeof d == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        f || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== r || u !== c) && sc(t, o, r, c), Pt = !1;
        var m = t.memoizedState;
        o.state = m, mi(t, r, o, s), u = t.memoizedState, a !== r || m !== u || Pe.current || Pt ? (typeof d == "function" && (Nl(t, n, d, r), u = t.memoizedState), (a = Pt || rc(t, n, a, r, m, u, c)) ? (f || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), o.props = r, o.state = u, o.context = c, r = a) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
    } else {
        o = t.stateNode, Xf(e, t), a = t.memoizedProps, c = t.type === t.elementType ? a : Ye(t.type, a), o.props = c, f = t.pendingProps, m = o.context, u = n.contextType, typeof u == "object" && u !== null ? u = We(u) : (u = Te(n) ? pn : ye.current, u = Zn(t, u));
        var x = n.getDerivedStateFromProps;
        (d = typeof x == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== f || m !== u) && sc(t, o, r, u), Pt = !1, m = t.memoizedState, o.state = m, mi(t, r, o, s);
        var y = t.memoizedState;
        a !== f || m !== y || Pe.current || Pt ? (typeof x == "function" && (Nl(t, n, x, r), y = t.memoizedState), (c = Pt || rc(t, n, c, r, m, y, u) || !1) ? (d || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, y, u), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, y, u)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = y), o.props = r, o.state = y, o.context = u, r = c) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1)
    }
    return Pl(e, t, n, r, i, s)
}

function Pl(e, t, n, r, s, i) {
    Nm(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return s && Qu(t, n, !1), wt(e, t, i);
    r = t.stateNode, Ng.current = t;
    var a = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && o ? (t.child = qn(t, e.child, null, i), t.child = qn(t, null, a, i)) : we(e, t, a, i), t.memoizedState = r.state, s && Qu(t, n, !0), t.child
}

function jm(e) {
    var t = e.stateNode;
    t.pendingContext ? Yu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Yu(e, t.context, !1), Ta(e, t.containerInfo)
}

function dc(e, t, n, r, s) {
    return Jn(), Sa(s), t.flags |= 256, we(e, t, n, r), t.child
}
var Tl = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};

function El(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}

function km(e, t, n) {
    var r = t.pendingProps,
        s = Y.current,
        i = !1,
        o = (t.flags & 128) !== 0,
        a;
    if ((a = o) || (a = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0), a ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1), B(Y, s & 1), e === null) return wl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, o = {
        mode: "hidden",
        children: o
    }, !(r & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = o) : i = Gi(o, r, 0, null), e = mn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = El(n), t.memoizedState = Tl, e) : Va(t, o));
    if (s = e.memoizedState, s !== null && (a = s.dehydrated, a !== null)) return jg(e, t, o, r, a, s, n);
    if (i) {
        i = r.fallback, o = t.mode, s = e.child, a = s.sibling;
        var u = {
            mode: "hidden",
            children: r.children
        };
        return !(o & 1) && t.child !== s ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = Ot(s, u), r.subtreeFlags = s.subtreeFlags & 14680064), a !== null ? i = Ot(a, i) : (i = mn(i, o, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, o = e.child.memoizedState, o = o === null ? El(n) : {
            baseLanes: o.baseLanes | n,
            cachePool: null,
            transitions: o.transitions
        }, i.memoizedState = o, i.childLanes = e.childLanes & ~n, t.memoizedState = Tl, r
    }
    return i = e.child, e = i.sibling, r = Ot(i, {
        mode: "visible",
        children: r.children
    }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
}

function Va(e, t) {
    return t = Gi({
        mode: "visible",
        children: t
    }, e.mode, 0, null), t.return = e, e.child = t
}

function bs(e, t, n, r) {
    return r !== null && Sa(r), qn(t, e.child, null, n), e = Va(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
}

function jg(e, t, n, r, s, i, o) {
    if (n) return t.flags & 256 ? (t.flags &= -257, r = bo(Error(P(422))), bs(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, s = t.mode, r = Gi({
        mode: "visible",
        children: r.children
    }, s, 0, null), i = mn(i, s, o, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, t.mode & 1 && qn(t, e.child, null, o), t.child.memoizedState = El(o), t.memoizedState = Tl, i);
    if (!(t.mode & 1)) return bs(e, t, o, null);
    if (s.data === "$!") {
        if (r = s.nextSibling && s.nextSibling.dataset, r) var a = r.dgst;
        return r = a, i = Error(P(419)), r = bo(i, r, void 0), bs(e, t, o, r)
    }
    if (a = (o & e.childLanes) !== 0, Ce || a) {
        if (r = ce, r !== null) {
            switch (o & -o) {
                case 4:
                    s = 2;
                    break;
                case 16:
                    s = 8;
                    break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    s = 32;
                    break;
                case 536870912:
                    s = 268435456;
                    break;
                default:
                    s = 0
            }
            s = s & (r.suspendedLanes | o) ? 0 : s, s !== 0 && s !== i.retryLane && (i.retryLane = s, vt(e, s), Je(r, e, s, -1))
        }
        return Ba(), r = bo(Error(P(421))), bs(e, t, o, r)
    }
    return s.data === "$?" ? (t.flags |= 128, t.child = e.child, t = _g.bind(null, e), s._reactRetry = t, null) : (e = i.treeContext, Le = Vt(s.nextSibling), De = t, G = !0, Xe = null, e !== null && (Be[Ue++] = ct, Be[Ue++] = dt, Be[Ue++] = gn, ct = e.id, dt = e.overflow, gn = t), t = Va(t, r.children), t.flags |= 4096, t)
}

function fc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Sl(e.return, t, n)
}

function Ao(e, t, n, r, s) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: s
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = s)
}

function Cm(e, t, n) {
    var r = t.pendingProps,
        s = r.revealOrder,
        i = r.tail;
    if (we(e, t, r.children, n), r = Y.current, r & 2) r = r & 1 | 2, t.flags |= 128;
    else {
        if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && fc(e, n, t);
            else if (e.tag === 19) fc(e, n, t);
            else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) break e;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        r &= 1
    }
    if (B(Y, r), !(t.mode & 1)) t.memoizedState = null;
    else switch (s) {
        case "forwards":
            for (n = t.child, s = null; n !== null;) e = n.alternate, e !== null && hi(e) === null && (s = n), n = n.sibling;
            n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), Ao(t, !1, s, n, i);
            break;
        case "backwards":
            for (n = null, s = t.child, t.child = null; s !== null;) {
                if (e = s.alternate, e !== null && hi(e) === null) {
                    t.child = s;
                    break
                }
                e = s.sibling, s.sibling = n, n = s, s = e
            }
            Ao(t, !0, n, null, i);
            break;
        case "together":
            Ao(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
    }
    return t.child
}

function Ws(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
}

function wt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), yn |= t.lanes, !(n & t.childLanes)) return null;
    if (e !== null && t.child !== e.child) throw Error(P(153));
    if (t.child !== null) {
        for (e = t.child, n = Ot(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ot(e, e.pendingProps), n.return = t;
        n.sibling = null
    }
    return t.child
}

function kg(e, t, n) {
    switch (t.tag) {
        case 3:
            jm(t), Jn();
            break;
        case 5:
            Zf(t);
            break;
        case 1:
            Te(t.type) && ai(t);
            break;
        case 4:
            Ta(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context,
                s = t.memoizedProps.value;
            B(di, r._currentValue), r._currentValue = s;
            break;
        case 13:
            if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (B(Y, Y.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? km(e, t, n) : (B(Y, Y.current & 1), e = wt(e, t, n), e !== null ? e.sibling : null);
            B(Y, Y.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0, e.flags & 128) {
                if (r) return Cm(e, t, n);
                t.flags |= 128
            }
            if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), B(Y, Y.current), r) break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0, Sm(e, t, n)
    }
    return wt(e, t, n)
}
var Pm, bl, Tm, Em;
Pm = function(e, t) {
    for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n, n = n.child;
            continue
        }
        if (n === t) break;
        for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return
        }
        n.sibling.return = n.return, n = n.sibling
    }
};
bl = function() {};
Tm = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
        e = t.stateNode, un(ot.current);
        var i = null;
        switch (n) {
            case "input":
                s = Zo(e, s), r = Zo(e, r), i = [];
                break;
            case "select":
                s = Z({}, s, {
                    value: void 0
                }), r = Z({}, r, {
                    value: void 0
                }), i = [];
                break;
            case "textarea":
                s = el(e, s), r = el(e, r), i = [];
                break;
            default:
                typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = oi)
        }
        nl(n, r);
        var o;
        n = null;
        for (c in s)
            if (!r.hasOwnProperty(c) && s.hasOwnProperty(c) && s[c] != null)
                if (c === "style") {
                    var a = s[c];
                    for (o in a) a.hasOwnProperty(o) && (n || (n = {}), n[o] = "")
                } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (Or.hasOwnProperty(c) ? i || (i = []) : (i = i || []).push(c, null));
        for (c in r) {
            var u = r[c];
            if (a = s != null ? s[c] : void 0, r.hasOwnProperty(c) && u !== a && (u != null || a != null))
                if (c === "style")
                    if (a) {
                        for (o in a) !a.hasOwnProperty(o) || u && u.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
                        for (o in u) u.hasOwnProperty(o) && a[o] !== u[o] && (n || (n = {}), n[o] = u[o])
                    } else n || (i || (i = []), i.push(c, n)), n = u;
            else c === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, a = a ? a.__html : void 0, u != null && a !== u && (i = i || []).push(c, u)) : c === "children" ? typeof u != "string" && typeof u != "number" || (i = i || []).push(c, "" + u) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (Or.hasOwnProperty(c) ? (u != null && c === "onScroll" && $("scroll", e), i || a === u || (i = [])) : (i = i || []).push(c, u))
        }
        n && (i = i || []).push("style", n);
        var c = i;
        (t.updateQueue = c) && (t.flags |= 4)
    }
};
Em = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
};

function gr(e, t) {
    if (!G) switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
    }
}

function pe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
    if (t)
        for (var s = e.child; s !== null;) n |= s.lanes | s.childLanes, r |= s.subtreeFlags & 14680064, r |= s.flags & 14680064, s.return = e, s = s.sibling;
    else
        for (s = e.child; s !== null;) n |= s.lanes | s.childLanes, r |= s.subtreeFlags, r |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t
}

function Cg(e, t, n) {
    var r = t.pendingProps;
    switch (wa(t), t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return pe(t), null;
        case 1:
            return Te(t.type) && li(), pe(t), null;
        case 3:
            return r = t.stateNode, er(), H(Pe), H(ye), ba(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ts(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Xe !== null && (Fl(Xe), Xe = null))), bl(e, t), pe(t), null;
        case 5:
            Ea(t);
            var s = un(Zr.current);
            if (n = t.type, e !== null && t.stateNode != null) Tm(e, t, n, r, s), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
            else {
                if (!r) {
                    if (t.stateNode === null) throw Error(P(166));
                    return pe(t), null
                }
                if (e = un(ot.current), Ts(t)) {
                    r = t.stateNode, n = t.type;
                    var i = t.memoizedProps;
                    switch (r[st] = t, r[Qr] = i, e = (t.mode & 1) !== 0, n) {
                        case "dialog":
                            $("cancel", r), $("close", r);
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            $("load", r);
                            break;
                        case "video":
                        case "audio":
                            for (s = 0; s < jr.length; s++) $(jr[s], r);
                            break;
                        case "source":
                            $("error", r);
                            break;
                        case "img":
                        case "image":
                        case "link":
                            $("error", r), $("load", r);
                            break;
                        case "details":
                            $("toggle", r);
                            break;
                        case "input":
                            Su(r, i), $("invalid", r);
                            break;
                        case "select":
                            r._wrapperState = {
                                wasMultiple: !!i.multiple
                            }, $("invalid", r);
                            break;
                        case "textarea":
                            ju(r, i), $("invalid", r)
                    }
                    nl(n, i), s = null;
                    for (var o in i)
                        if (i.hasOwnProperty(o)) {
                            var a = i[o];
                            o === "children" ? typeof a == "string" ? r.textContent !== a && (i.suppressHydrationWarning !== !0 && Ps(r.textContent, a, e), s = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (i.suppressHydrationWarning !== !0 && Ps(r.textContent, a, e), s = ["children", "" + a]) : Or.hasOwnProperty(o) && a != null && o === "onScroll" && $("scroll", r)
                        }
                    switch (n) {
                        case "input":
                            ys(r), Nu(r, i, !0);
                            break;
                        case "textarea":
                            ys(r), ku(r);
                            break;
                        case "select":
                        case "option":
                            break;
                        default:
                            typeof i.onClick == "function" && (r.onclick = oi)
                    }
                    r = s, t.updateQueue = r, r !== null && (t.flags |= 4)
                } else {
                    o = s.nodeType === 9 ? s : s.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = tf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                        is: r.is
                    }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[st] = t, e[Qr] = r, Pm(e, t, !1, !1), t.stateNode = e;
                    e: {
                        switch (o = rl(n, r), n) {
                            case "dialog":
                                $("cancel", e), $("close", e), s = r;
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                $("load", e), s = r;
                                break;
                            case "video":
                            case "audio":
                                for (s = 0; s < jr.length; s++) $(jr[s], e);
                                s = r;
                                break;
                            case "source":
                                $("error", e), s = r;
                                break;
                            case "img":
                            case "image":
                            case "link":
                                $("error", e), $("load", e), s = r;
                                break;
                            case "details":
                                $("toggle", e), s = r;
                                break;
                            case "input":
                                Su(e, r), s = Zo(e, r), $("invalid", e);
                                break;
                            case "option":
                                s = r;
                                break;
                            case "select":
                                e._wrapperState = {
                                    wasMultiple: !!r.multiple
                                }, s = Z({}, r, {
                                    value: void 0
                                }), $("invalid", e);
                                break;
                            case "textarea":
                                ju(e, r), s = el(e, r), $("invalid", e);
                                break;
                            default:
                                s = r
                        }
                        nl(n, s),
                        a = s;
                        for (i in a)
                            if (a.hasOwnProperty(i)) {
                                var u = a[i];
                                i === "style" ? sf(e, u) : i === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && nf(e, u)) : i === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && zr(e, u) : typeof u == "number" && zr(e, "" + u) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Or.hasOwnProperty(i) ? u != null && i === "onScroll" && $("scroll", e) : u != null && ia(e, i, u, o))
                            }
                        switch (n) {
                            case "input":
                                ys(e), Nu(e, r, !1);
                                break;
                            case "textarea":
                                ys(e), ku(e);
                                break;
                            case "option":
                                r.value != null && e.setAttribute("value", "" + Ut(r.value));
                                break;
                            case "select":
                                e.multiple = !!r.multiple, i = r.value, i != null ? Hn(e, !!r.multiple, i, !1) : r.defaultValue != null && Hn(e, !!r.multiple, r.defaultValue, !0);
                                break;
                            default:
                                typeof s.onClick == "function" && (e.onclick = oi)
                        }
                        switch (n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                r = !!r.autoFocus;
                                break e;
                            case "img":
                                r = !0;
                                break e;
                            default:
                                r = !1
                        }
                    }
                    r && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
            }
            return pe(t), null;
        case 6:
            if (e && t.stateNode != null) Em(e, t, e.memoizedProps, r);
            else {
                if (typeof r != "string" && t.stateNode === null) throw Error(P(166));
                if (n = un(Zr.current), un(ot.current), Ts(t)) {
                    if (r = t.stateNode, n = t.memoizedProps, r[st] = t, (i = r.nodeValue !== n) && (e = De, e !== null)) switch (e.tag) {
                        case 3:
                            Ps(r.nodeValue, n, (e.mode & 1) !== 0);
                            break;
                        case 5:
                            e.memoizedProps.suppressHydrationWarning !== !0 && Ps(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                    i && (t.flags |= 4)
                } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[st] = t, t.stateNode = r
            }
            return pe(t), null;
        case 13:
            if (H(Y), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (G && Le !== null && t.mode & 1 && !(t.flags & 128)) Gf(), Jn(), t.flags |= 98560, i = !1;
                else if (i = Ts(t), r !== null && r.dehydrated !== null) {
                    if (e === null) {
                        if (!i) throw Error(P(318));
                        if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(P(317));
                        i[st] = t
                    } else Jn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    pe(t), i = !1
                } else Xe !== null && (Fl(Xe), Xe = null), i = !0;
                if (!i) return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || Y.current & 1 ? le === 0 && (le = 3) : Ba())), t.updateQueue !== null && (t.flags |= 4), pe(t), null);
        case 4:
            return er(), bl(e, t), e === null && Kr(t.stateNode.containerInfo), pe(t), null;
        case 10:
            return ka(t.type._context), pe(t), null;
        case 17:
            return Te(t.type) && li(), pe(t), null;
        case 19:
            if (H(Y), i = t.memoizedState, i === null) return pe(t), null;
            if (r = (t.flags & 128) !== 0, o = i.rendering, o === null)
                if (r) gr(i, !1);
                else {
                    if (le !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (o = hi(e), o !== null) {
                                for (t.flags |= 128, gr(i, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) i = n, e = r, i.flags &= 14680066, o = i.alternate, o === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, e = o.dependencies, i.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }), n = n.sibling;
                                return B(Y, Y.current & 1 | 2), t.child
                            }
                            e = e.sibling
                        }
                    i.tail !== null && te() > nr && (t.flags |= 128, r = !0, gr(i, !1), t.lanes = 4194304)
                }
            else {
                if (!r)
                    if (e = hi(o), e !== null) {
                        if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), gr(i, !0), i.tail === null && i.tailMode === "hidden" && !o.alternate && !G) return pe(t), null
                    } else 2 * te() - i.renderingStartTime > nr && n !== 1073741824 && (t.flags |= 128, r = !0, gr(i, !1), t.lanes = 4194304);
                i.isBackwards ? (o.sibling = t.child, t.child = o) : (n = i.last, n !== null ? n.sibling = o : t.child = o, i.last = o)
            }
            return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = te(), t.sibling = null, n = Y.current, B(Y, r ? n & 1 | 2 : n & 1), t) : (pe(t), null);
        case 22:
        case 23:
            return za(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Me & 1073741824 && (pe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pe(t), null;
        case 24:
            return null;
        case 25:
            return null
    }
    throw Error(P(156, t.tag))
}

function Pg(e, t) {
    switch (wa(t), t.tag) {
        case 1:
            return Te(t.type) && li(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
            return er(), H(Pe), H(ye), ba(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 5:
            return Ea(t), null;
        case 13:
            if (H(Y), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                if (t.alternate === null) throw Error(P(340));
                Jn()
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
            return H(Y), null;
        case 4:
            return er(), null;
        case 10:
            return ka(t.type._context), null;
        case 22:
        case 23:
            return za(), null;
        case 24:
            return null;
        default:
            return null
    }
}
var As = !1,
    xe = !1,
    Tg = typeof WeakSet == "function" ? WeakSet : Set,
    b = null;

function In(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function") try {
            n(null)
        } catch (r) {
            q(e, t, r)
        } else n.current = null
}

function Al(e, t, n) {
    try {
        n()
    } catch (r) {
        q(e, t, r)
    }
}
var mc = !1;

function Eg(e, t) {
    if (ml = ri, e = Df(), ya(e)) {
        if ("selectionStart" in e) var n = {
            start: e.selectionStart,
            end: e.selectionEnd
        };
        else e: {
            n = (n = e.ownerDocument) && n.defaultView || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
                n = r.anchorNode;
                var s = r.anchorOffset,
                    i = r.focusNode;
                r = r.focusOffset;
                try {
                    n.nodeType, i.nodeType
                } catch {
                    n = null;
                    break e
                }
                var o = 0,
                    a = -1,
                    u = -1,
                    c = 0,
                    d = 0,
                    f = e,
                    m = null;
                t: for (;;) {
                    for (var x; f !== n || s !== 0 && f.nodeType !== 3 || (a = o + s), f !== i || r !== 0 && f.nodeType !== 3 || (u = o + r), f.nodeType === 3 && (o += f.nodeValue.length), (x = f.firstChild) !== null;) m = f, f = x;
                    for (;;) {
                        if (f === e) break t;
                        if (m === n && ++c === s && (a = o), m === i && ++d === r && (u = o), (x = f.nextSibling) !== null) break;
                        f = m, m = f.parentNode
                    }
                    f = x
                }
                n = a === -1 || u === -1 ? null : {
                    start: a,
                    end: u
                }
            } else n = null
        }
        n = n || {
            start: 0,
            end: 0
        }
    } else n = null;
    for (hl = {
            focusedElem: e,
            selectionRange: n
        }, ri = !1, b = t; b !== null;)
        if (t = b, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, b = e;
        else
            for (; b !== null;) {
                t = b;
                try {
                    var y = t.alternate;
                    if (t.flags & 1024) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (y !== null) {
                                var v = y.memoizedProps,
                                    j = y.memoizedState,
                                    g = t.stateNode,
                                    h = g.getSnapshotBeforeUpdate(t.elementType === t.type ? v : Ye(t.type, v), j);
                                g.__reactInternalSnapshotBeforeUpdate = h
                            }
                            break;
                        case 3:
                            var p = t.stateNode.containerInfo;
                            p.nodeType === 1 ? p.textContent = "" : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(P(163))
                    }
                } catch (w) {
                    q(t, t.return, w)
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, b = e;
                    break
                }
                b = t.return
            }
    return y = mc, mc = !1, y
}

function Mr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
        var s = r = r.next;
        do {
            if ((s.tag & e) === e) {
                var i = s.destroy;
                s.destroy = void 0, i !== void 0 && Al(t, n, i)
            }
            s = s.next
        } while (s !== r)
    }
}

function Hi(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}

function Ml(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}

function bm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, bm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[st], delete t[Qr], delete t[xl], delete t[cg], delete t[dg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
}

function Am(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}

function hc(e) {
    e: for (;;) {
        for (; e.sibling === null;) {
            if (e.return === null || Am(e.return)) return null;
            e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
            e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
    }
}

function Ll(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = oi));
    else if (r !== 4 && (e = e.child, e !== null))
        for (Ll(e, t, n), e = e.sibling; e !== null;) Ll(e, t, n), e = e.sibling
}

function Dl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null))
        for (Dl(e, t, n), e = e.sibling; e !== null;) Dl(e, t, n), e = e.sibling
}
var de = null,
    Qe = !1;

function jt(e, t, n) {
    for (n = n.child; n !== null;) Mm(e, t, n), n = n.sibling
}

function Mm(e, t, n) {
    if (it && typeof it.onCommitFiberUnmount == "function") try {
        it.onCommitFiberUnmount(_i, n)
    } catch {}
    switch (n.tag) {
        case 5:
            xe || In(n, t);
        case 6:
            var r = de,
                s = Qe;
            de = null, jt(e, t, n), de = r, Qe = s, de !== null && (Qe ? (e = de, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : de.removeChild(n.stateNode));
            break;
        case 18:
            de !== null && (Qe ? (e = de, n = n.stateNode, e.nodeType === 8 ? jo(e.parentNode, n) : e.nodeType === 1 && jo(e, n), Hr(e)) : jo(de, n.stateNode));
            break;
        case 4:
            r = de, s = Qe, de = n.stateNode.containerInfo, Qe = !0, jt(e, t, n), de = r, Qe = s;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!xe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                s = r = r.next;
                do {
                    var i = s,
                        o = i.destroy;
                    i = i.tag, o !== void 0 && (i & 2 || i & 4) && Al(n, t, o), s = s.next
                } while (s !== r)
            }
            jt(e, t, n);
            break;
        case 1:
            if (!xe && (In(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
            } catch (a) {
                q(n, t, a)
            }
            jt(e, t, n);
            break;
        case 21:
            jt(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (xe = (r = xe) || n.memoizedState !== null, jt(e, t, n), xe = r) : jt(e, t, n);
            break;
        default:
            jt(e, t, n)
    }
}

function pc(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new Tg), t.forEach(function(r) {
            var s = Fg.bind(null, e, r);
            n.has(r) || (n.add(r), r.then(s, s))
        })
    }
}

function Ke(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var s = n[r];
            try {
                var i = e,
                    o = t,
                    a = o;
                e: for (; a !== null;) {
                    switch (a.tag) {
                        case 5:
                            de = a.stateNode, Qe = !1;
                            break e;
                        case 3:
                            de = a.stateNode.containerInfo, Qe = !0;
                            break e;
                        case 4:
                            de = a.stateNode.containerInfo, Qe = !0;
                            break e
                    }
                    a = a.return
                }
                if (de === null) throw Error(P(160));
                Mm(i, o, s), de = null, Qe = !1;
                var u = s.alternate;
                u !== null && (u.return = null), s.return = null
            } catch (c) {
                q(s, t, c)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) Lm(t, e), t = t.sibling
}

function Lm(e, t) {
    var n = e.alternate,
        r = e.flags;
    switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (Ke(t, e), nt(e), r & 4) {
                try {
                    Mr(3, e, e.return), Hi(3, e)
                } catch (v) {
                    q(e, e.return, v)
                }
                try {
                    Mr(5, e, e.return)
                } catch (v) {
                    q(e, e.return, v)
                }
            }
            break;
        case 1:
            Ke(t, e), nt(e), r & 512 && n !== null && In(n, n.return);
            break;
        case 5:
            if (Ke(t, e), nt(e), r & 512 && n !== null && In(n, n.return), e.flags & 32) {
                var s = e.stateNode;
                try {
                    zr(s, "")
                } catch (v) {
                    q(e, e.return, v)
                }
            }
            if (r & 4 && (s = e.stateNode, s != null)) {
                var i = e.memoizedProps,
                    o = n !== null ? n.memoizedProps : i,
                    a = e.type,
                    u = e.updateQueue;
                if (e.updateQueue = null, u !== null) try {
                    a === "input" && i.type === "radio" && i.name != null && qd(s, i), rl(a, o);
                    var c = rl(a, i);
                    for (o = 0; o < u.length; o += 2) {
                        var d = u[o],
                            f = u[o + 1];
                        d === "style" ? sf(s, f) : d === "dangerouslySetInnerHTML" ? nf(s, f) : d === "children" ? zr(s, f) : ia(s, d, f, c)
                    }
                    switch (a) {
                        case "input":
                            Jo(s, i);
                            break;
                        case "textarea":
                            ef(s, i);
                            break;
                        case "select":
                            var m = s._wrapperState.wasMultiple;
                            s._wrapperState.wasMultiple = !!i.multiple;
                            var x = i.value;
                            x != null ? Hn(s, !!i.multiple, x, !1) : m !== !!i.multiple && (i.defaultValue != null ? Hn(s, !!i.multiple, i.defaultValue, !0) : Hn(s, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    s[Qr] = i
                } catch (v) {
                    q(e, e.return, v)
                }
            }
            break;
        case 6:
            if (Ke(t, e), nt(e), r & 4) {
                if (e.stateNode === null) throw Error(P(162));
                s = e.stateNode, i = e.memoizedProps;
                try {
                    s.nodeValue = i
                } catch (v) {
                    q(e, e.return, v)
                }
            }
            break;
        case 3:
            if (Ke(t, e), nt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                Hr(t.containerInfo)
            } catch (v) {
                q(e, e.return, v)
            }
            break;
        case 4:
            Ke(t, e), nt(e);
            break;
        case 13:
            Ke(t, e), nt(e), s = e.child, s.flags & 8192 && (i = s.memoizedState !== null, s.stateNode.isHidden = i, !i || s.alternate !== null && s.alternate.memoizedState !== null || (Ia = te())), r & 4 && pc(e);
            break;
        case 22:
            if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? (xe = (c = xe) || d, Ke(t, e), xe = c) : Ke(t, e), nt(e), r & 8192) {
                if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !d && e.mode & 1)
                    for (b = e, d = e.child; d !== null;) {
                        for (f = b = d; b !== null;) {
                            switch (m = b, x = m.child, m.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    Mr(4, m, m.return);
                                    break;
                                case 1:
                                    In(m, m.return);
                                    var y = m.stateNode;
                                    if (typeof y.componentWillUnmount == "function") {
                                        r = m, n = m.return;
                                        try {
                                            t = r, y.props = t.memoizedProps, y.state = t.memoizedState, y.componentWillUnmount()
                                        } catch (v) {
                                            q(r, n, v)
                                        }
                                    }
                                    break;
                                case 5:
                                    In(m, m.return);
                                    break;
                                case 22:
                                    if (m.memoizedState !== null) {
                                        xc(f);
                                        continue
                                    }
                            }
                            x !== null ? (x.return = m, b = x) : xc(f)
                        }
                        d = d.sibling
                    }
                e: for (d = null, f = e;;) {
                    if (f.tag === 5) {
                        if (d === null) {
                            d = f;
                            try {
                                s = f.stateNode, c ? (i = s.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (a = f.stateNode, u = f.memoizedProps.style, o = u != null && u.hasOwnProperty("display") ? u.display : null, a.style.display = rf("display", o))
                            } catch (v) {
                                q(e, e.return, v)
                            }
                        }
                    } else if (f.tag === 6) {
                        if (d === null) try {
                            f.stateNode.nodeValue = c ? "" : f.memoizedProps
                        } catch (v) {
                            q(e, e.return, v)
                        }
                    } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                        f.child.return = f, f = f.child;
                        continue
                    }
                    if (f === e) break e;
                    for (; f.sibling === null;) {
                        if (f.return === null || f.return === e) break e;
                        d === f && (d = null), f = f.return
                    }
                    d === f && (d = null), f.sibling.return = f.return, f = f.sibling
                }
            }
            break;
        case 19:
            Ke(t, e), nt(e), r & 4 && pc(e);
            break;
        case 21:
            break;
        default:
            Ke(t, e), nt(e)
    }
}

function nt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null;) {
                    if (Am(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(P(160))
            }
            switch (r.tag) {
                case 5:
                    var s = r.stateNode;
                    r.flags & 32 && (zr(s, ""), r.flags &= -33);
                    var i = hc(e);
                    Dl(e, i, s);
                    break;
                case 3:
                case 4:
                    var o = r.stateNode.containerInfo,
                        a = hc(e);
                    Ll(e, a, o);
                    break;
                default:
                    throw Error(P(161))
            }
        }
        catch (u) {
            q(e, e.return, u)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}

function bg(e, t, n) {
    b = e, Dm(e)
}

function Dm(e, t, n) {
    for (var r = (e.mode & 1) !== 0; b !== null;) {
        var s = b,
            i = s.child;
        if (s.tag === 22 && r) {
            var o = s.memoizedState !== null || As;
            if (!o) {
                var a = s.alternate,
                    u = a !== null && a.memoizedState !== null || xe;
                a = As;
                var c = xe;
                if (As = o, (xe = u) && !c)
                    for (b = s; b !== null;) o = b, u = o.child, o.tag === 22 && o.memoizedState !== null ? yc(s) : u !== null ? (u.return = o, b = u) : yc(s);
                for (; i !== null;) b = i, Dm(i), i = i.sibling;
                b = s, As = a, xe = c
            }
            gc(e)
        } else s.subtreeFlags & 8772 && i !== null ? (i.return = s, b = i) : gc(e)
    }
}

function gc(e) {
    for (; b !== null;) {
        var t = b;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772) switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        xe || Hi(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !xe)
                            if (n === null) r.componentDidMount();
                            else {
                                var s = t.elementType === t.type ? n.memoizedProps : Ye(t.type, n.memoizedProps);
                                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && ec(t, i, r);
                        break;
                    case 3:
                        var o = t.updateQueue;
                        if (o !== null) {
                            if (n = null, t.child !== null) switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                            }
                            ec(t, o, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var u = t.memoizedProps;
                            switch (t.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    u.autoFocus && n.focus();
                                    break;
                                case "img":
                                    u.src && (n.src = u.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var c = t.alternate;
                            if (c !== null) {
                                var d = c.memoizedState;
                                if (d !== null) {
                                    var f = d.dehydrated;
                                    f !== null && Hr(f)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(P(163))
                }
                xe || t.flags & 512 && Ml(t)
            } catch (m) {
                q(t, t.return, m)
            }
        }
        if (t === e) {
            b = null;
            break
        }
        if (n = t.sibling, n !== null) {
            n.return = t.return, b = n;
            break
        }
        b = t.return
    }
}

function xc(e) {
    for (; b !== null;) {
        var t = b;
        if (t === e) {
            b = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return, b = n;
            break
        }
        b = t.return
    }
}

function yc(e) {
    for (; b !== null;) {
        var t = b;
        try {
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        Hi(4, t)
                    } catch (u) {
                        q(t, n, u)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == "function") {
                        var s = t.return;
                        try {
                            r.componentDidMount()
                        } catch (u) {
                            q(t, s, u)
                        }
                    }
                    var i = t.return;
                    try {
                        Ml(t)
                    } catch (u) {
                        q(t, i, u)
                    }
                    break;
                case 5:
                    var o = t.return;
                    try {
                        Ml(t)
                    } catch (u) {
                        q(t, o, u)
                    }
            }
        } catch (u) {
            q(t, t.return, u)
        }
        if (t === e) {
            b = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return, b = a;
            break
        }
        b = t.return
    }
}
var Ag = Math.ceil,
    xi = Nt.ReactCurrentDispatcher,
    _a = Nt.ReactCurrentOwner,
    He = Nt.ReactCurrentBatchConfig,
    I = 0,
    ce = null,
    ie = null,
    fe = 0,
    Me = 0,
    On = Yt(0),
    le = 0,
    ts = null,
    yn = 0,
    Wi = 0,
    Fa = 0,
    Lr = null,
    ke = null,
    Ia = 0,
    nr = 1 / 0,
    at = null,
    yi = !1,
    Rl = null,
    Ft = null,
    Ms = !1,
    Mt = null,
    vi = 0,
    Dr = 0,
    Vl = null,
    Gs = -1,
    Ks = 0;

function Se() {
    return I & 6 ? te() : Gs !== -1 ? Gs : Gs = te()
}

function It(e) {
    return e.mode & 1 ? I & 2 && fe !== 0 ? fe & -fe : mg.transition !== null ? (Ks === 0 && (Ks = xf()), Ks) : (e = O, e !== 0 || (e = window.event, e = e === void 0 ? 16 : kf(e.type)), e) : 1
}

function Je(e, t, n, r) {
    if (50 < Dr) throw Dr = 0, Vl = null, Error(P(185));
    os(e, n, r), (!(I & 2) || e !== ce) && (e === ce && (!(I & 2) && (Wi |= n), le === 4 && bt(e, fe)), Ee(e, r), n === 1 && I === 0 && !(t.mode & 1) && (nr = te() + 500, Bi && Qt()))
}

function Ee(e, t) {
    var n = e.callbackNode;
    m0(e, t);
    var r = ni(e, e === ce ? fe : 0);
    if (r === 0) n !== null && Tu(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
        if (n != null && Tu(n), t === 1) e.tag === 0 ? fg(vc.bind(null, e)) : $f(vc.bind(null, e)), ag(function() {
            !(I & 6) && Qt()
        }), n = null;
        else {
            switch (yf(r)) {
                case 1:
                    n = ca;
                    break;
                case 4:
                    n = pf;
                    break;
                case 16:
                    n = ti;
                    break;
                case 536870912:
                    n = gf;
                    break;
                default:
                    n = ti
            }
            n = Bm(n, Rm.bind(null, e))
        }
        e.callbackPriority = t, e.callbackNode = n
    }
}

function Rm(e, t) {
    if (Gs = -1, Ks = 0, I & 6) throw Error(P(327));
    var n = e.callbackNode;
    if (Qn() && e.callbackNode !== n) return null;
    var r = ni(e, e === ce ? fe : 0);
    if (r === 0) return null;
    if (r & 30 || r & e.expiredLanes || t) t = wi(e, r);
    else {
        t = r;
        var s = I;
        I |= 2;
        var i = _m();
        (ce !== e || fe !== t) && (at = null, nr = te() + 500, fn(e, t));
        do try {
            Dg();
            break
        } catch (a) {
            Vm(e, a)
        }
        while (!0);
        ja(), xi.current = i, I = s, ie !== null ? t = 0 : (ce = null, fe = 0, t = le)
    }
    if (t !== 0) {
        if (t === 2 && (s = al(e), s !== 0 && (r = s, t = _l(e, s))), t === 1) throw n = ts, fn(e, 0), bt(e, r), Ee(e, te()), n;
        if (t === 6) bt(e, r);
        else {
            if (s = e.current.alternate, !(r & 30) && !Mg(s) && (t = wi(e, r), t === 2 && (i = al(e), i !== 0 && (r = i, t = _l(e, i))), t === 1)) throw n = ts, fn(e, 0), bt(e, r), Ee(e, te()), n;
            switch (e.finishedWork = s, e.finishedLanes = r, t) {
                case 0:
                case 1:
                    throw Error(P(345));
                case 2:
                    nn(e, ke, at);
                    break;
                case 3:
                    if (bt(e, r), (r & 130023424) === r && (t = Ia + 500 - te(), 10 < t)) {
                        if (ni(e, 0) !== 0) break;
                        if (s = e.suspendedLanes, (s & r) !== r) {
                            Se(), e.pingedLanes |= e.suspendedLanes & s;
                            break
                        }
                        e.timeoutHandle = gl(nn.bind(null, e, ke, at), t);
                        break
                    }
                    nn(e, ke, at);
                    break;
                case 4:
                    if (bt(e, r), (r & 4194240) === r) break;
                    for (t = e.eventTimes, s = -1; 0 < r;) {
                        var o = 31 - Ze(r);
                        i = 1 << o, o = t[o], o > s && (s = o), r &= ~i
                    }
                    if (r = s, r = te() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ag(r / 1960)) - r, 10 < r) {
                        e.timeoutHandle = gl(nn.bind(null, e, ke, at), r);
                        break
                    }
                    nn(e, ke, at);
                    break;
                case 5:
                    nn(e, ke, at);
                    break;
                default:
                    throw Error(P(329))
            }
        }
    }
    return Ee(e, te()), e.callbackNode === n ? Rm.bind(null, e) : null
}

function _l(e, t) {
    var n = Lr;
    return e.current.memoizedState.isDehydrated && (fn(e, t).flags |= 256), e = wi(e, t), e !== 2 && (t = ke, ke = n, t !== null && Fl(t)), e
}

function Fl(e) {
    ke === null ? ke = e : ke.push.apply(ke, e)
}

function Mg(e) {
    for (var t = e;;) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores, n !== null))
                for (var r = 0; r < n.length; r++) {
                    var s = n[r],
                        i = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!qe(i(), s)) return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return !0;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
    }
    return !0
}

function bt(e, t) {
    for (t &= ~Fa, t &= ~Wi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
        var n = 31 - Ze(t),
            r = 1 << n;
        e[n] = -1, t &= ~r
    }
}

function vc(e) {
    if (I & 6) throw Error(P(327));
    Qn();
    var t = ni(e, 0);
    if (!(t & 1)) return Ee(e, te()), null;
    var n = wi(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = al(e);
        r !== 0 && (t = r, n = _l(e, r))
    }
    if (n === 1) throw n = ts, fn(e, 0), bt(e, t), Ee(e, te()), n;
    if (n === 6) throw Error(P(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, nn(e, ke, at), Ee(e, te()), null
}

function Oa(e, t) {
    var n = I;
    I |= 1;
    try {
        return e(t)
    } finally {
        I = n, I === 0 && (nr = te() + 500, Bi && Qt())
    }
}

function vn(e) {
    Mt !== null && Mt.tag === 0 && !(I & 6) && Qn();
    var t = I;
    I |= 1;
    var n = He.transition,
        r = O;
    try {
        if (He.transition = null, O = 1, e) return e()
    } finally {
        O = r, He.transition = n, I = t, !(I & 6) && Qt()
    }
}

function za() {
    Me = On.current, H(On)
}

function fn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, lg(n)), ie !== null)
        for (n = ie.return; n !== null;) {
            var r = n;
            switch (wa(r), r.tag) {
                case 1:
                    r = r.type.childContextTypes, r != null && li();
                    break;
                case 3:
                    er(), H(Pe), H(ye), ba();
                    break;
                case 5:
                    Ea(r);
                    break;
                case 4:
                    er();
                    break;
                case 13:
                    H(Y);
                    break;
                case 19:
                    H(Y);
                    break;
                case 10:
                    ka(r.type._context);
                    break;
                case 22:
                case 23:
                    za()
            }
            n = n.return
        }
    if (ce = e, ie = e = Ot(e.current, null), fe = Me = t, le = 0, ts = null, Fa = Wi = yn = 0, ke = Lr = null, an !== null) {
        for (t = 0; t < an.length; t++)
            if (n = an[t], r = n.interleaved, r !== null) {
                n.interleaved = null;
                var s = r.next,
                    i = n.pending;
                if (i !== null) {
                    var o = i.next;
                    i.next = s, r.next = o
                }
                n.pending = r
            }
        an = null
    }
    return e
}

function Vm(e, t) {
    do {
        var n = ie;
        try {
            if (ja(), $s.current = gi, pi) {
                for (var r = X.memoizedState; r !== null;) {
                    var s = r.queue;
                    s !== null && (s.pending = null), r = r.next
                }
                pi = !1
            }
            if (xn = 0, ue = oe = X = null, Ar = !1, Jr = 0, _a.current = null, n === null || n.return === null) {
                le = 1, ts = t, ie = null;
                break
            }
            e: {
                var i = e,
                    o = n.return,
                    a = n,
                    u = t;
                if (t = fe, a.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
                    var c = u,
                        d = a,
                        f = d.tag;
                    if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                        var m = d.alternate;
                        m ? (d.updateQueue = m.updateQueue, d.memoizedState = m.memoizedState, d.lanes = m.lanes) : (d.updateQueue = null, d.memoizedState = null)
                    }
                    var x = oc(o);
                    if (x !== null) {
                        x.flags &= -257, lc(x, o, a, i, t), x.mode & 1 && ic(i, c, t), t = x, u = c;
                        var y = t.updateQueue;
                        if (y === null) {
                            var v = new Set;
                            v.add(u), t.updateQueue = v
                        } else y.add(u);
                        break e
                    } else {
                        if (!(t & 1)) {
                            ic(i, c, t), Ba();
                            break e
                        }
                        u = Error(P(426))
                    }
                } else if (G && a.mode & 1) {
                    var j = oc(o);
                    if (j !== null) {
                        !(j.flags & 65536) && (j.flags |= 256), lc(j, o, a, i, t), Sa(tr(u, a));
                        break e
                    }
                }
                i = u = tr(u, a),
                le !== 4 && (le = 2),
                Lr === null ? Lr = [i] : Lr.push(i),
                i = o;do {
                    switch (i.tag) {
                        case 3:
                            i.flags |= 65536, t &= -t, i.lanes |= t;
                            var g = ym(i, u, t);
                            qu(i, g);
                            break e;
                        case 1:
                            a = u;
                            var h = i.type,
                                p = i.stateNode;
                            if (!(i.flags & 128) && (typeof h.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (Ft === null || !Ft.has(p)))) {
                                i.flags |= 65536, t &= -t, i.lanes |= t;
                                var w = vm(i, a, t);
                                qu(i, w);
                                break e
                            }
                    }
                    i = i.return
                } while (i !== null)
            }
            Im(n)
        } catch (S) {
            t = S, ie === n && n !== null && (ie = n = n.return);
            continue
        }
        break
    } while (!0)
}

function _m() {
    var e = xi.current;
    return xi.current = gi, e === null ? gi : e
}

function Ba() {
    (le === 0 || le === 3 || le === 2) && (le = 4), ce === null || !(yn & 268435455) && !(Wi & 268435455) || bt(ce, fe)
}

function wi(e, t) {
    var n = I;
    I |= 2;
    var r = _m();
    (ce !== e || fe !== t) && (at = null, fn(e, t));
    do try {
        Lg();
        break
    } catch (s) {
        Vm(e, s)
    }
    while (!0);
    if (ja(), I = n, xi.current = r, ie !== null) throw Error(P(261));
    return ce = null, fe = 0, le
}

function Lg() {
    for (; ie !== null;) Fm(ie)
}

function Dg() {
    for (; ie !== null && !s0();) Fm(ie)
}

function Fm(e) {
    var t = zm(e.alternate, e, Me);
    e.memoizedProps = e.pendingProps, t === null ? Im(e) : ie = t, _a.current = null
}

function Im(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return, t.flags & 32768) {
            if (n = Pg(n, t), n !== null) {
                n.flags &= 32767, ie = n;
                return
            }
            if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
            else {
                le = 6, ie = null;
                return
            }
        } else if (n = Cg(n, t, Me), n !== null) {
            ie = n;
            return
        }
        if (t = t.sibling, t !== null) {
            ie = t;
            return
        }
        ie = t = e
    } while (t !== null);
    le === 0 && (le = 5)
}

function nn(e, t, n) {
    var r = O,
        s = He.transition;
    try {
        He.transition = null, O = 1, Rg(e, t, n, r)
    } finally {
        He.transition = s, O = r
    }
    return null
}

function Rg(e, t, n, r) {
    do Qn(); while (Mt !== null);
    if (I & 6) throw Error(P(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(P(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (h0(e, i), e === ce && (ie = ce = null, fe = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ms || (Ms = !0, Bm(ti, function() {
            return Qn(), null
        })), i = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || i) {
        i = He.transition, He.transition = null;
        var o = O;
        O = 1;
        var a = I;
        I |= 4, _a.current = null, Eg(e, n), Lm(n, e), eg(hl), ri = !!ml, hl = ml = null, e.current = n, bg(n), i0(), I = a, O = o, He.transition = i
    } else e.current = n;
    if (Ms && (Ms = !1, Mt = e, vi = s), i = e.pendingLanes, i === 0 && (Ft = null), a0(n.stateNode), Ee(e, te()), t !== null)
        for (r = e.onRecoverableError, n = 0; n < t.length; n++) s = t[n], r(s.value, {
            componentStack: s.stack,
            digest: s.digest
        });
    if (yi) throw yi = !1, e = Rl, Rl = null, e;
    return vi & 1 && e.tag !== 0 && Qn(), i = e.pendingLanes, i & 1 ? e === Vl ? Dr++ : (Dr = 0, Vl = e) : Dr = 0, Qt(), null
}

function Qn() {
    if (Mt !== null) {
        var e = yf(vi),
            t = He.transition,
            n = O;
        try {
            if (He.transition = null, O = 16 > e ? 16 : e, Mt === null) var r = !1;
            else {
                if (e = Mt, Mt = null, vi = 0, I & 6) throw Error(P(331));
                var s = I;
                for (I |= 4, b = e.current; b !== null;) {
                    var i = b,
                        o = i.child;
                    if (b.flags & 16) {
                        var a = i.deletions;
                        if (a !== null) {
                            for (var u = 0; u < a.length; u++) {
                                var c = a[u];
                                for (b = c; b !== null;) {
                                    var d = b;
                                    switch (d.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            Mr(8, d, i)
                                    }
                                    var f = d.child;
                                    if (f !== null) f.return = d, b = f;
                                    else
                                        for (; b !== null;) {
                                            d = b;
                                            var m = d.sibling,
                                                x = d.return;
                                            if (bm(d), d === c) {
                                                b = null;
                                                break
                                            }
                                            if (m !== null) {
                                                m.return = x, b = m;
                                                break
                                            }
                                            b = x
                                        }
                                }
                            }
                            var y = i.alternate;
                            if (y !== null) {
                                var v = y.child;
                                if (v !== null) {
                                    y.child = null;
                                    do {
                                        var j = v.sibling;
                                        v.sibling = null, v = j
                                    } while (v !== null)
                                }
                            }
                            b = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && o !== null) o.return = i, b = o;
                    else e: for (; b !== null;) {
                        if (i = b, i.flags & 2048) switch (i.tag) {
                            case 0:
                            case 11:
                            case 15:
                                Mr(9, i, i.return)
                        }
                        var g = i.sibling;
                        if (g !== null) {
                            g.return = i.return, b = g;
                            break e
                        }
                        b = i.return
                    }
                }
                var h = e.current;
                for (b = h; b !== null;) {
                    o = b;
                    var p = o.child;
                    if (o.subtreeFlags & 2064 && p !== null) p.return = o, b = p;
                    else e: for (o = h; b !== null;) {
                        if (a = b, a.flags & 2048) try {
                            switch (a.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Hi(9, a)
                            }
                        } catch (S) {
                            q(a, a.return, S)
                        }
                        if (a === o) {
                            b = null;
                            break e
                        }
                        var w = a.sibling;
                        if (w !== null) {
                            w.return = a.return, b = w;
                            break e
                        }
                        b = a.return
                    }
                }
                if (I = s, Qt(), it && typeof it.onPostCommitFiberRoot == "function") try {
                    it.onPostCommitFiberRoot(_i, e)
                } catch {}
                r = !0
            }
            return r
        } finally {
            O = n, He.transition = t
        }
    }
    return !1
}

function wc(e, t, n) {
    t = tr(n, t), t = ym(e, t, 1), e = _t(e, t, 1), t = Se(), e !== null && (os(e, 1, t), Ee(e, t))
}

function q(e, t, n) {
    if (e.tag === 3) wc(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                wc(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ft === null || !Ft.has(r))) {
                    e = tr(n, e), e = vm(t, e, 1), t = _t(t, e, 1), e = Se(), t !== null && (os(t, 1, e), Ee(t, e));
                    break
                }
            }
            t = t.return
        }
}

function Vg(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Se(), e.pingedLanes |= e.suspendedLanes & n, ce === e && (fe & n) === n && (le === 4 || le === 3 && (fe & 130023424) === fe && 500 > te() - Ia ? fn(e, 0) : Fa |= n), Ee(e, t)
}

function Om(e, t) {
    t === 0 && (e.mode & 1 ? (t = Ss, Ss <<= 1, !(Ss & 130023424) && (Ss = 4194304)) : t = 1);
    var n = Se();
    e = vt(e, t), e !== null && (os(e, t, n), Ee(e, n))
}

function _g(e) {
    var t = e.memoizedState,
        n = 0;
    t !== null && (n = t.retryLane), Om(e, n)
}

function Fg(e, t) {
    var n = 0;
    switch (e.tag) {
        case 13:
            var r = e.stateNode,
                s = e.memoizedState;
            s !== null && (n = s.retryLane);
            break;
        case 19:
            r = e.stateNode;
            break;
        default:
            throw Error(P(314))
    }
    r !== null && r.delete(t), Om(e, n)
}
var zm;
zm = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Pe.current) Ce = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128)) return Ce = !1, kg(e, t, n);
            Ce = !!(e.flags & 131072)
        }
    else Ce = !1, G && t.flags & 1048576 && Hf(t, ci, t.index);
    switch (t.lanes = 0, t.tag) {
        case 2:
            var r = t.type;
            Ws(e, t), e = t.pendingProps;
            var s = Zn(t, ye.current);
            Yn(t, n), s = Ma(null, t, r, e, s, n);
            var i = La();
            return t.flags |= 1, typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Te(r) ? (i = !0, ai(t)) : i = !1, t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, Pa(t), s.updater = $i, t.stateNode = s, s._reactInternals = t, jl(t, r, e, n), t = Pl(null, t, r, !0, i, n)) : (t.tag = 0, G && i && va(t), we(null, t, s, n), t = t.child), t;
        case 16:
            r = t.elementType;
            e: {
                switch (Ws(e, t), e = t.pendingProps, s = r._init, r = s(r._payload), t.type = r, s = t.tag = Og(r), e = Ye(r, e), s) {
                    case 0:
                        t = Cl(null, t, r, e, n);
                        break e;
                    case 1:
                        t = cc(null, t, r, e, n);
                        break e;
                    case 11:
                        t = ac(null, t, r, e, n);
                        break e;
                    case 14:
                        t = uc(null, t, r, Ye(r.type, e), n);
                        break e
                }
                throw Error(P(306, r, ""))
            }
            return t;
        case 0:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ye(r, s), Cl(e, t, r, s, n);
        case 1:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ye(r, s), cc(e, t, r, s, n);
        case 3:
            e: {
                if (jm(t), e === null) throw Error(P(387));r = t.pendingProps,
                i = t.memoizedState,
                s = i.element,
                Xf(e, t),
                mi(t, r, null, n);
                var o = t.memoizedState;
                if (r = o.element, i.isDehydrated)
                    if (i = {
                            element: r,
                            isDehydrated: !1,
                            cache: o.cache,
                            pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                            transitions: o.transitions
                        }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
                        s = tr(Error(P(423)), t), t = dc(e, t, r, n, s);
                        break e
                    } else if (r !== s) {
                    s = tr(Error(P(424)), t), t = dc(e, t, r, n, s);
                    break e
                } else
                    for (Le = Vt(t.stateNode.containerInfo.firstChild), De = t, G = !0, Xe = null, n = Yf(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
                else {
                    if (Jn(), r === s) {
                        t = wt(e, t, n);
                        break e
                    }
                    we(e, t, r, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return Zf(t), e === null && wl(t), r = t.type, s = t.pendingProps, i = e !== null ? e.memoizedProps : null, o = s.children, pl(r, s) ? o = null : i !== null && pl(r, i) && (t.flags |= 32), Nm(e, t), we(e, t, o, n), t.child;
        case 6:
            return e === null && wl(t), null;
        case 13:
            return km(e, t, n);
        case 4:
            return Ta(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = qn(t, null, r, n) : we(e, t, r, n), t.child;
        case 11:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ye(r, s), ac(e, t, r, s, n);
        case 7:
            return we(e, t, t.pendingProps, n), t.child;
        case 8:
            return we(e, t, t.pendingProps.children, n), t.child;
        case 12:
            return we(e, t, t.pendingProps.children, n), t.child;
        case 10:
            e: {
                if (r = t.type._context, s = t.pendingProps, i = t.memoizedProps, o = s.value, B(di, r._currentValue), r._currentValue = o, i !== null)
                    if (qe(i.value, o)) {
                        if (i.children === s.children && !Pe.current) {
                            t = wt(e, t, n);
                            break e
                        }
                    } else
                        for (i = t.child, i !== null && (i.return = t); i !== null;) {
                            var a = i.dependencies;
                            if (a !== null) {
                                o = i.child;
                                for (var u = a.firstContext; u !== null;) {
                                    if (u.context === r) {
                                        if (i.tag === 1) {
                                            u = mt(-1, n & -n), u.tag = 2;
                                            var c = i.updateQueue;
                                            if (c !== null) {
                                                c = c.shared;
                                                var d = c.pending;
                                                d === null ? u.next = u : (u.next = d.next, d.next = u), c.pending = u
                                            }
                                        }
                                        i.lanes |= n, u = i.alternate, u !== null && (u.lanes |= n), Sl(i.return, n, t), a.lanes |= n;
                                        break
                                    }
                                    u = u.next
                                }
                            } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
                            else if (i.tag === 18) {
                                if (o = i.return, o === null) throw Error(P(341));
                                o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Sl(o, n, t), o = i.sibling
                            } else o = i.child;
                            if (o !== null) o.return = i;
                            else
                                for (o = i; o !== null;) {
                                    if (o === t) {
                                        o = null;
                                        break
                                    }
                                    if (i = o.sibling, i !== null) {
                                        i.return = o.return, o = i;
                                        break
                                    }
                                    o = o.return
                                }
                            i = o
                        }
                we(e, t, s.children, n),
                t = t.child
            }
            return t;
        case 9:
            return s = t.type, r = t.pendingProps.children, Yn(t, n), s = We(s), r = r(s), t.flags |= 1, we(e, t, r, n), t.child;
        case 14:
            return r = t.type, s = Ye(r, t.pendingProps), s = Ye(r.type, s), uc(e, t, r, s, n);
        case 15:
            return wm(e, t, t.type, t.pendingProps, n);
        case 17:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ye(r, s), Ws(e, t), t.tag = 1, Te(r) ? (e = !0, ai(t)) : e = !1, Yn(t, n), xm(t, r, s), jl(t, r, s, n), Pl(null, t, r, !0, e, n);
        case 19:
            return Cm(e, t, n);
        case 22:
            return Sm(e, t, n)
    }
    throw Error(P(156, t.tag))
};

function Bm(e, t) {
    return hf(e, t)
}

function Ig(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
}

function $e(e, t, n, r) {
    return new Ig(e, t, n, r)
}

function Ua(e) {
    return e = e.prototype, !(!e || !e.isReactComponent)
}

function Og(e) {
    if (typeof e == "function") return Ua(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof, e === la) return 11;
        if (e === aa) return 14
    }
    return 2
}

function Ot(e, t) {
    var n = e.alternate;
    return n === null ? (n = $e(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
}

function Ys(e, t, n, r, s, i) {
    var o = 2;
    if (r = e, typeof e == "function") Ua(e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else e: switch (e) {
        case bn:
            return mn(n.children, s, i, t);
        case oa:
            o = 8, s |= 8;
            break;
        case Ko:
            return e = $e(12, n, t, s | 2), e.elementType = Ko, e.lanes = i, e;
        case Yo:
            return e = $e(13, n, t, s), e.elementType = Yo, e.lanes = i, e;
        case Qo:
            return e = $e(19, n, t, s), e.elementType = Qo, e.lanes = i, e;
        case Xd:
            return Gi(n, s, i, t);
        default:
            if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                case Yd:
                    o = 10;
                    break e;
                case Qd:
                    o = 9;
                    break e;
                case la:
                    o = 11;
                    break e;
                case aa:
                    o = 14;
                    break e;
                case Ct:
                    o = 16, r = null;
                    break e
            }
            throw Error(P(130, e == null ? e : typeof e, ""))
    }
    return t = $e(o, n, t, s), t.elementType = e, t.type = r, t.lanes = i, t
}

function mn(e, t, n, r) {
    return e = $e(7, e, r, t), e.lanes = n, e
}

function Gi(e, t, n, r) {
    return e = $e(22, e, r, t), e.elementType = Xd, e.lanes = n, e.stateNode = {
        isHidden: !1
    }, e
}

function Mo(e, t, n) {
    return e = $e(6, e, null, t), e.lanes = n, e
}

function Lo(e, t, n) {
    return t = $e(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    }, t
}

function zg(e, t, n, r, s) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = fo(0), this.expirationTimes = fo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = fo(0), this.identifierPrefix = r, this.onRecoverableError = s, this.mutableSourceEagerHydrationData = null
}

function $a(e, t, n, r, s, i, o, a, u) {
    return e = new zg(e, t, n, a, u), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = $e(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    }, Pa(i), e
}

function Bg(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: En,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}

function Um(e) {
    if (!e) return $t;
    e = e._reactInternals;
    e: {
        if (jn(e) !== e || e.tag !== 1) throw Error(P(170));
        var t = e;do {
            switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (Te(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
            }
            t = t.return
        } while (t !== null);
        throw Error(P(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Te(n)) return Uf(e, n, t)
    }
    return t
}

function $m(e, t, n, r, s, i, o, a, u) {
    return e = $a(n, r, !0, e, s, i, o, a, u), e.context = Um(null), n = e.current, r = Se(), s = It(n), i = mt(r, s), i.callback = t ? ? null, _t(n, i, s), e.current.lanes = s, os(e, s, r), Ee(e, r), e
}

function Ki(e, t, n, r) {
    var s = t.current,
        i = Se(),
        o = It(s);
    return n = Um(n), t.context === null ? t.context = n : t.pendingContext = n, t = mt(i, o), t.payload = {
        element: e
    }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = _t(s, t, o), e !== null && (Je(e, s, o, i), Us(e, s, o)), o
}

function Si(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
    }
}

function Sc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}

function Ha(e, t) {
    Sc(e, t), (e = e.alternate) && Sc(e, t)
}

function Ug() {
    return null
}
var Hm = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
};

function Wa(e) {
    this._internalRoot = e
}
Yi.prototype.render = Wa.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(P(409));
    Ki(e, t, null, null)
};
Yi.prototype.unmount = Wa.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        vn(function() {
            Ki(null, e, null, null)
        }), t[yt] = null
    }
};

function Yi(e) {
    this._internalRoot = e
}
Yi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Sf();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Et.length && t !== 0 && t < Et[n].priority; n++);
        Et.splice(n, 0, e), n === 0 && jf(e)
    }
};

function Ga(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}

function Qi(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}

function Nc() {}

function $g(e, t, n, r, s) {
    if (s) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var c = Si(o);
                i.call(c)
            }
        }
        var o = $m(t, r, e, 0, null, !1, !1, "", Nc);
        return e._reactRootContainer = o, e[yt] = o.current, Kr(e.nodeType === 8 ? e.parentNode : e), vn(), o
    }
    for (; s = e.lastChild;) e.removeChild(s);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var c = Si(u);
            a.call(c)
        }
    }
    var u = $a(e, 0, !1, null, null, !1, !1, "", Nc);
    return e._reactRootContainer = u, e[yt] = u.current, Kr(e.nodeType === 8 ? e.parentNode : e), vn(function() {
        Ki(t, u, n, r)
    }), u
}

function Xi(e, t, n, r, s) {
    var i = n._reactRootContainer;
    if (i) {
        var o = i;
        if (typeof s == "function") {
            var a = s;
            s = function() {
                var u = Si(o);
                a.call(u)
            }
        }
        Ki(t, o, e, s)
    } else o = $g(n, t, e, s, r);
    return Si(o)
}
vf = function(e) {
    switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = Nr(t.pendingLanes);
                n !== 0 && (da(t, n | 1), Ee(t, te()), !(I & 6) && (nr = te() + 500, Qt()))
            }
            break;
        case 13:
            vn(function() {
                var r = vt(e, 1);
                if (r !== null) {
                    var s = Se();
                    Je(r, e, 1, s)
                }
            }), Ha(e, 1)
    }
};
fa = function(e) {
    if (e.tag === 13) {
        var t = vt(e, 134217728);
        if (t !== null) {
            var n = Se();
            Je(t, e, 134217728, n)
        }
        Ha(e, 134217728)
    }
};
wf = function(e) {
    if (e.tag === 13) {
        var t = It(e),
            n = vt(e, t);
        if (n !== null) {
            var r = Se();
            Je(n, e, t, r)
        }
        Ha(e, t)
    }
};
Sf = function() {
    return O
};
Nf = function(e, t) {
    var n = O;
    try {
        return O = e, t()
    } finally {
        O = n
    }
};
il = function(e, t, n) {
    switch (t) {
        case "input":
            if (Jo(e, n), t = n.name, n.type === "radio" && t != null) {
                for (n = e; n.parentNode;) n = n.parentNode;
                for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                        var s = zi(r);
                        if (!s) throw Error(P(90));
                        Jd(r), Jo(r, s)
                    }
                }
            }
            break;
        case "textarea":
            ef(e, n);
            break;
        case "select":
            t = n.value, t != null && Hn(e, !!n.multiple, t, !1)
    }
};
af = Oa;
uf = vn;
var Hg = {
        usingClientEntryPoint: !1,
        Events: [as, Dn, zi, of , lf, Oa]
    },
    xr = {
        findFiberByHostInstance: ln,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    },
    Wg = {
        bundleType: xr.bundleType,
        version: xr.version,
        rendererPackageName: xr.rendererPackageName,
        rendererConfig: xr.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: Nt.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = ff(e), e === null ? null : e.stateNode
        },
        findFiberByHostInstance: xr.findFiberByHostInstance || Ug,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ls = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ls.isDisabled && Ls.supportsFiber) try {
        _i = Ls.inject(Wg), it = Ls
    } catch {}
}
_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Hg;
_e.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ga(t)) throw Error(P(200));
    return Bg(e, t, null, n)
};
_e.createRoot = function(e, t) {
    if (!Ga(e)) throw Error(P(299));
    var n = !1,
        r = "",
        s = Hm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = $a(e, 1, !1, null, null, n, !1, r, s), e[yt] = t.current, Kr(e.nodeType === 8 ? e.parentNode : e), new Wa(t)
};
_e.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0) throw typeof e.render == "function" ? Error(P(188)) : (e = Object.keys(e).join(","), Error(P(268, e)));
    return e = ff(t), e = e === null ? null : e.stateNode, e
};
_e.flushSync = function(e) {
    return vn(e)
};
_e.hydrate = function(e, t, n) {
    if (!Qi(t)) throw Error(P(200));
    return Xi(null, e, t, !0, n)
};
_e.hydrateRoot = function(e, t, n) {
    if (!Ga(e)) throw Error(P(405));
    var r = n != null && n.hydratedSources || null,
        s = !1,
        i = "",
        o = Hm;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = $m(t, null, e, 1, n ? ? null, s, !1, i, o), e[yt] = t.current, Kr(e), r)
        for (e = 0; e < r.length; e++) n = r[e], s = n._getVersion, s = s(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(n, s);
    return new Yi(t)
};
_e.render = function(e, t, n) {
    if (!Qi(t)) throw Error(P(200));
    return Xi(null, e, t, !1, n)
};
_e.unmountComponentAtNode = function(e) {
    if (!Qi(e)) throw Error(P(40));
    return e._reactRootContainer ? (vn(function() {
        Xi(null, null, e, !1, function() {
            e._reactRootContainer = null, e[yt] = null
        })
    }), !0) : !1
};
_e.unstable_batchedUpdates = Oa;
_e.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Qi(n)) throw Error(P(200));
    if (e == null || e._reactInternals === void 0) throw Error(P(38));
    return Xi(e, t, n, !1, r)
};
_e.version = "18.3.1-next-f1338f8080-20240426";

function Wm() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wm)
    } catch (e) {
        console.error(e)
    }
}
Wm(), Hd.exports = _e;
var Gg = Hd.exports,
    Gm, jc = Gg;
Gm = jc.createRoot, jc.hydrateRoot;
const Km = N.createContext({
        transformPagePoint: e => e,
        isStatic: !1,
        reducedMotion: "never"
    }),
    Zi = N.createContext({}),
    Ji = N.createContext(null),
    qi = typeof document < "u",
    Ka = qi ? N.useLayoutEffect : N.useEffect,
    Ym = N.createContext({
        strict: !1
    }),
    Ya = e => e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(),
    Kg = "framerAppearId",
    Qm = "data-" + Ya(Kg);

function Yg(e, t, n, r) {
    const {
        visualElement: s
    } = N.useContext(Zi), i = N.useContext(Ym), o = N.useContext(Ji), a = N.useContext(Km).reducedMotion, u = N.useRef();
    r = r || i.renderer, !u.current && r && (u.current = r(e, {
        visualState: t,
        parent: s,
        props: n,
        presenceContext: o,
        blockInitialAnimation: o ? o.initial === !1 : !1,
        reducedMotionConfig: a
    }));
    const c = u.current;
    N.useInsertionEffect(() => {
        c && c.update(n, o)
    });
    const d = N.useRef(!!(n[Qm] && !window.HandoffComplete));
    return Ka(() => {
        c && (c.render(), d.current && c.animationState && c.animationState.animateChanges())
    }), N.useEffect(() => {
        c && (c.updateFeatures(), !d.current && c.animationState && c.animationState.animateChanges(), d.current && (d.current = !1, window.HandoffComplete = !0))
    }), c
}

function zn(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}

function Qg(e, t, n) {
    return N.useCallback(r => {
        r && e.mount && e.mount(r), t && (r ? t.mount(r) : t.unmount()), n && (typeof n == "function" ? n(r) : zn(n) && (n.current = r))
    }, [t])
}

function ns(e) {
    return typeof e == "string" || Array.isArray(e)
}

function eo(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
const Qa = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
    Xa = ["initial", ...Qa];

function to(e) {
    return eo(e.animate) || Xa.some(t => ns(e[t]))
}

function Xm(e) {
    return !!(to(e) || e.variants)
}

function Xg(e, t) {
    if (to(e)) {
        const {
            initial: n,
            animate: r
        } = e;
        return {
            initial: n === !1 || ns(n) ? n : void 0,
            animate: ns(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}

function Zg(e) {
    const {
        initial: t,
        animate: n
    } = Xg(e, N.useContext(Zi));
    return N.useMemo(() => ({
        initial: t,
        animate: n
    }), [kc(t), kc(n)])
}

function kc(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const Cc = {
        animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"]
    },
    rs = {};
for (const e in Cc) rs[e] = {
    isEnabled: t => Cc[e].some(n => !!t[n])
};

function Jg(e) {
    for (const t in e) rs[t] = { ...rs[t],
        ...e[t]
    }
}
const Za = N.createContext({}),
    Zm = N.createContext({}),
    qg = Symbol.for("motionComponentSymbol");

function ex({
    preloadedFeatures: e,
    createVisualElement: t,
    useRender: n,
    useVisualState: r,
    Component: s
}) {
    e && Jg(e);

    function i(a, u) {
        let c;
        const d = { ...N.useContext(Km),
                ...a,
                layoutId: tx(a)
            },
            {
                isStatic: f
            } = d,
            m = Zg(a),
            x = r(a, f);
        if (!f && qi) {
            m.visualElement = Yg(s, x, d, t);
            const y = N.useContext(Zm),
                v = N.useContext(Ym).strict;
            m.visualElement && (c = m.visualElement.loadFeatures(d, v, e, y))
        }
        return N.createElement(Zi.Provider, {
            value: m
        }, c && m.visualElement ? N.createElement(c, {
            visualElement: m.visualElement,
            ...d
        }) : null, n(s, a, Qg(x, m.visualElement, u), x, f, m.visualElement))
    }
    const o = N.forwardRef(i);
    return o[qg] = s, o
}

function tx({
    layoutId: e
}) {
    const t = N.useContext(Za).id;
    return t && e !== void 0 ? t + "-" + e : e
}

function nx(e) {
    function t(r, s = {}) {
        return ex(e(r, s))
    }
    if (typeof Proxy > "u") return t;
    const n = new Map;
    return new Proxy(t, {
        get: (r, s) => (n.has(s) || n.set(s, t(s)), n.get(s))
    })
}
const rx = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

function Ja(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(rx.indexOf(e) > -1 || /[A-Z]/.test(e))
}
const Ni = {};

function sx(e) {
    Object.assign(Ni, e)
}
const cs = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
    kn = new Set(cs);

function Jm(e, {
    layout: t,
    layoutId: n
}) {
    return kn.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Ni[e] || e === "opacity")
}
const be = e => !!(e && e.getVelocity),
    ix = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective"
    },
    ox = cs.length;

function lx(e, {
    enableHardwareAcceleration: t = !0,
    allowTransformNone: n = !0
}, r, s) {
    let i = "";
    for (let o = 0; o < ox; o++) {
        const a = cs[o];
        if (e[a] !== void 0) {
            const u = ix[a] || a;
            i += `${u}(${e[a]}) `
        }
    }
    return t && !e.z && (i += "translateZ(0)"), i = i.trim(), s ? i = s(e, r ? "" : i) : n && r && (i = "none"), i
}
const qm = e => t => typeof t == "string" && t.startsWith(e),
    eh = qm("--"),
    Il = qm("var(--"),
    ax = /var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)/g,
    ux = (e, t) => t && typeof e == "number" ? t.transform(e) : e,
    Ht = (e, t, n) => Math.min(Math.max(n, e), t),
    Cn = {
        test: e => typeof e == "number",
        parse: parseFloat,
        transform: e => e
    },
    Rr = { ...Cn,
        transform: e => Ht(0, 1, e)
    },
    Ds = { ...Cn,
        default: 1
    },
    Vr = e => Math.round(e * 1e5) / 1e5,
    no = /(-)?([\d]*\.?[\d])+/g,
    th = /(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,
    cx = /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;

function ds(e) {
    return typeof e == "string"
}
const fs = e => ({
        test: t => ds(t) && t.endsWith(e) && t.split(" ").length === 1,
        parse: parseFloat,
        transform: t => `${t}${e}`
    }),
    kt = fs("deg"),
    lt = fs("%"),
    L = fs("px"),
    dx = fs("vh"),
    fx = fs("vw"),
    Pc = { ...lt,
        parse: e => lt.parse(e) / 100,
        transform: e => lt.transform(e * 100)
    },
    Tc = { ...Cn,
        transform: Math.round
    },
    nh = {
        borderWidth: L,
        borderTopWidth: L,
        borderRightWidth: L,
        borderBottomWidth: L,
        borderLeftWidth: L,
        borderRadius: L,
        radius: L,
        borderTopLeftRadius: L,
        borderTopRightRadius: L,
        borderBottomRightRadius: L,
        borderBottomLeftRadius: L,
        width: L,
        maxWidth: L,
        height: L,
        maxHeight: L,
        size: L,
        top: L,
        right: L,
        bottom: L,
        left: L,
        padding: L,
        paddingTop: L,
        paddingRight: L,
        paddingBottom: L,
        paddingLeft: L,
        margin: L,
        marginTop: L,
        marginRight: L,
        marginBottom: L,
        marginLeft: L,
        rotate: kt,
        rotateX: kt,
        rotateY: kt,
        rotateZ: kt,
        scale: Ds,
        scaleX: Ds,
        scaleY: Ds,
        scaleZ: Ds,
        skew: kt,
        skewX: kt,
        skewY: kt,
        distance: L,
        translateX: L,
        translateY: L,
        translateZ: L,
        x: L,
        y: L,
        z: L,
        perspective: L,
        transformPerspective: L,
        opacity: Rr,
        originX: Pc,
        originY: Pc,
        originZ: L,
        zIndex: Tc,
        fillOpacity: Rr,
        strokeOpacity: Rr,
        numOctaves: Tc
    };

function qa(e, t, n, r) {
    const {
        style: s,
        vars: i,
        transform: o,
        transformOrigin: a
    } = e;
    let u = !1,
        c = !1,
        d = !0;
    for (const f in t) {
        const m = t[f];
        if (eh(f)) {
            i[f] = m;
            continue
        }
        const x = nh[f],
            y = ux(m, x);
        if (kn.has(f)) {
            if (u = !0, o[f] = y, !d) continue;
            m !== (x.default || 0) && (d = !1)
        } else f.startsWith("origin") ? (c = !0, a[f] = y) : s[f] = y
    }
    if (t.transform || (u || r ? s.transform = lx(e.transform, n, d, r) : s.transform && (s.transform = "none")), c) {
        const {
            originX: f = "50%",
            originY: m = "50%",
            originZ: x = 0
        } = a;
        s.transformOrigin = `${f} ${m} ${x}`
    }
}
const eu = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});

function rh(e, t, n) {
    for (const r in t) !be(t[r]) && !Jm(r, n) && (e[r] = t[r])
}

function mx({
    transformTemplate: e
}, t, n) {
    return N.useMemo(() => {
        const r = eu();
        return qa(r, t, {
            enableHardwareAcceleration: !n
        }, e), Object.assign({}, r.vars, r.style)
    }, [t])
}

function hx(e, t, n) {
    const r = e.style || {},
        s = {};
    return rh(s, r, e), Object.assign(s, mx(e, t, n)), e.transformValues ? e.transformValues(s) : s
}

function px(e, t, n) {
    const r = {},
        s = hx(e, t, n);
    return e.drag && e.dragListener !== !1 && (r.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = e.drag === !0 ? "none" : `pan-${e.drag==="x"?"y":"x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (r.tabIndex = 0), r.style = s, r
}
const gx = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "transformValues", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

function ji(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || gx.has(e)
}
let sh = e => !ji(e);

function xx(e) {
    e && (sh = t => t.startsWith("on") ? !ji(t) : e(t))
}
try {
    xx(require("@emotion/is-prop-valid").default)
} catch {}

function yx(e, t, n) {
    const r = {};
    for (const s in e) s === "values" && typeof e.values == "object" || (sh(s) || n === !0 && ji(s) || !t && !ji(s) || e.draggable && s.startsWith("onDrag")) && (r[s] = e[s]);
    return r
}

function Ec(e, t, n) {
    return typeof e == "string" ? e : L.transform(t + n * e)
}

function vx(e, t, n) {
    const r = Ec(t, e.x, e.width),
        s = Ec(n, e.y, e.height);
    return `${r} ${s}`
}
const wx = {
        offset: "stroke-dashoffset",
        array: "stroke-dasharray"
    },
    Sx = {
        offset: "strokeDashoffset",
        array: "strokeDasharray"
    };

function Nx(e, t, n = 1, r = 0, s = !0) {
    e.pathLength = 1;
    const i = s ? wx : Sx;
    e[i.offset] = L.transform(-r);
    const o = L.transform(t),
        a = L.transform(n);
    e[i.array] = `${o} ${a}`
}

function tu(e, {
    attrX: t,
    attrY: n,
    attrScale: r,
    originX: s,
    originY: i,
    pathLength: o,
    pathSpacing: a = 1,
    pathOffset: u = 0,
    ...c
}, d, f, m) {
    if (qa(e, c, d, m), f) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style, e.style = {};
    const {
        attrs: x,
        style: y,
        dimensions: v
    } = e;
    x.transform && (v && (y.transform = x.transform), delete x.transform), v && (s !== void 0 || i !== void 0 || y.transform) && (y.transformOrigin = vx(v, s !== void 0 ? s : .5, i !== void 0 ? i : .5)), t !== void 0 && (x.x = t), n !== void 0 && (x.y = n), r !== void 0 && (x.scale = r), o !== void 0 && Nx(x, o, a, u, !1)
}
const ih = () => ({ ...eu(),
        attrs: {}
    }),
    nu = e => typeof e == "string" && e.toLowerCase() === "svg";

function jx(e, t, n, r) {
    const s = N.useMemo(() => {
        const i = ih();
        return tu(i, t, {
            enableHardwareAcceleration: !1
        }, nu(r), e.transformTemplate), { ...i.attrs,
            style: { ...i.style
            }
        }
    }, [t]);
    if (e.style) {
        const i = {};
        rh(i, e.style, e), s.style = { ...i,
            ...s.style
        }
    }
    return s
}

function kx(e = !1) {
    return (n, r, s, {
        latestValues: i
    }, o) => {
        const u = (Ja(n) ? jx : px)(r, i, o, n),
            d = { ...yx(r, typeof n == "string", e),
                ...u,
                ref: s
            },
            {
                children: f
            } = r,
            m = N.useMemo(() => be(f) ? f.get() : f, [f]);
        return N.createElement(n, { ...d,
            children: m
        })
    }
}

function oh(e, {
    style: t,
    vars: n
}, r, s) {
    Object.assign(e.style, t, s && s.getProjectionStyles(r));
    for (const i in n) e.style.setProperty(i, n[i])
}
const lh = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);

function ah(e, t, n, r) {
    oh(e, t, void 0, r);
    for (const s in t.attrs) e.setAttribute(lh.has(s) ? s : Ya(s), t.attrs[s])
}

function ru(e, t) {
    const {
        style: n
    } = e, r = {};
    for (const s in n)(be(n[s]) || t.style && be(t.style[s]) || Jm(s, e)) && (r[s] = n[s]);
    return r
}

function uh(e, t) {
    const n = ru(e, t);
    for (const r in e)
        if (be(e[r]) || be(t[r])) {
            const s = cs.indexOf(r) !== -1 ? "attr" + r.charAt(0).toUpperCase() + r.substring(1) : r;
            n[s] = e[r]
        }
    return n
}

function su(e, t, n, r = {}, s = {}) {
    return typeof t == "function" && (t = t(n !== void 0 ? n : e.custom, r, s)), typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function" && (t = t(n !== void 0 ? n : e.custom, r, s)), t
}

function ch(e) {
    const t = N.useRef(null);
    return t.current === null && (t.current = e()), t.current
}
const ki = e => Array.isArray(e),
    Cx = e => !!(e && typeof e == "object" && e.mix && e.toValue),
    Px = e => ki(e) ? e[e.length - 1] || 0 : e;

function Qs(e) {
    const t = be(e) ? e.get() : e;
    return Cx(t) ? t.toValue() : t
}

function Tx({
    scrapeMotionValuesFromProps: e,
    createRenderState: t,
    onMount: n
}, r, s, i) {
    const o = {
        latestValues: Ex(r, s, i, e),
        renderState: t()
    };
    return n && (o.mount = a => n(r, a, o)), o
}
const dh = e => (t, n) => {
    const r = N.useContext(Zi),
        s = N.useContext(Ji),
        i = () => Tx(e, t, r, s);
    return n ? i() : ch(i)
};

function Ex(e, t, n, r) {
    const s = {},
        i = r(e, {});
    for (const m in i) s[m] = Qs(i[m]);
    let {
        initial: o,
        animate: a
    } = e;
    const u = to(e),
        c = Xm(e);
    t && c && !u && e.inherit !== !1 && (o === void 0 && (o = t.initial), a === void 0 && (a = t.animate));
    let d = n ? n.initial === !1 : !1;
    d = d || o === !1;
    const f = d ? a : o;
    return f && typeof f != "boolean" && !eo(f) && (Array.isArray(f) ? f : [f]).forEach(x => {
        const y = su(e, x);
        if (!y) return;
        const {
            transitionEnd: v,
            transition: j,
            ...g
        } = y;
        for (const h in g) {
            let p = g[h];
            if (Array.isArray(p)) {
                const w = d ? p.length - 1 : 0;
                p = p[w]
            }
            p !== null && (s[h] = p)
        }
        for (const h in v) s[h] = v[h]
    }), s
}
const ne = e => e;
class bc {
    constructor() {
        this.order = [], this.scheduled = new Set
    }
    add(t) {
        if (!this.scheduled.has(t)) return this.scheduled.add(t), this.order.push(t), !0
    }
    remove(t) {
        const n = this.order.indexOf(t);
        n !== -1 && (this.order.splice(n, 1), this.scheduled.delete(t))
    }
    clear() {
        this.order.length = 0, this.scheduled.clear()
    }
}

function bx(e) {
    let t = new bc,
        n = new bc,
        r = 0,
        s = !1,
        i = !1;
    const o = new WeakSet,
        a = {
            schedule: (u, c = !1, d = !1) => {
                const f = d && s,
                    m = f ? t : n;
                return c && o.add(u), m.add(u) && f && s && (r = t.order.length), u
            },
            cancel: u => {
                n.remove(u), o.delete(u)
            },
            process: u => {
                if (s) {
                    i = !0;
                    return
                }
                if (s = !0, [t, n] = [n, t], n.clear(), r = t.order.length, r)
                    for (let c = 0; c < r; c++) {
                        const d = t.order[c];
                        d(u), o.has(d) && (a.schedule(d), e())
                    }
                s = !1, i && (i = !1, a.process(u))
            }
        };
    return a
}
const Rs = ["prepare", "read", "update", "preRender", "render", "postRender"],
    Ax = 40;

function Mx(e, t) {
    let n = !1,
        r = !0;
    const s = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        i = Rs.reduce((f, m) => (f[m] = bx(() => n = !0), f), {}),
        o = f => i[f].process(s),
        a = () => {
            const f = performance.now();
            n = !1, s.delta = r ? 1e3 / 60 : Math.max(Math.min(f - s.timestamp, Ax), 1), s.timestamp = f, s.isProcessing = !0, Rs.forEach(o), s.isProcessing = !1, n && t && (r = !1, e(a))
        },
        u = () => {
            n = !0, r = !0, s.isProcessing || e(a)
        };
    return {
        schedule: Rs.reduce((f, m) => {
            const x = i[m];
            return f[m] = (y, v = !1, j = !1) => (n || u(), x.schedule(y, v, j)), f
        }, {}),
        cancel: f => Rs.forEach(m => i[m].cancel(f)),
        state: s,
        steps: i
    }
}
const {
    schedule: U,
    cancel: St,
    state: ge,
    steps: Do
} = Mx(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ne, !0), Lx = {
    useVisualState: dh({
        scrapeMotionValuesFromProps: uh,
        createRenderState: ih,
        onMount: (e, t, {
            renderState: n,
            latestValues: r
        }) => {
            U.read(() => {
                try {
                    n.dimensions = typeof t.getBBox == "function" ? t.getBBox() : t.getBoundingClientRect()
                } catch {
                    n.dimensions = {
                        x: 0,
                        y: 0,
                        width: 0,
                        height: 0
                    }
                }
            }), U.render(() => {
                tu(n, r, {
                    enableHardwareAcceleration: !1
                }, nu(t.tagName), e.transformTemplate), ah(t, n)
            })
        }
    })
}, Dx = {
    useVisualState: dh({
        scrapeMotionValuesFromProps: ru,
        createRenderState: eu
    })
};

function Rx(e, {
    forwardMotionProps: t = !1
}, n, r) {
    return { ...Ja(e) ? Lx : Dx,
        preloadedFeatures: n,
        useRender: kx(t),
        createVisualElement: r,
        Component: e
    }
}

function ft(e, t, n, r = {
    passive: !0
}) {
    return e.addEventListener(t, n, r), () => e.removeEventListener(t, n)
}
const fh = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1;

function ro(e, t = "page") {
    return {
        point: {
            x: e[t + "X"],
            y: e[t + "Y"]
        }
    }
}
const Vx = e => t => fh(t) && e(t, ro(t));

function ht(e, t, n, r) {
    return ft(e, t, Vx(n), r)
}
const _x = (e, t) => n => t(e(n)),
    zt = (...e) => e.reduce(_x);

function mh(e) {
    let t = null;
    return () => {
        const n = () => {
            t = null
        };
        return t === null ? (t = e, n) : !1
    }
}
const Ac = mh("dragHorizontal"),
    Mc = mh("dragVertical");

function hh(e) {
    let t = !1;
    if (e === "y") t = Mc();
    else if (e === "x") t = Ac();
    else {
        const n = Ac(),
            r = Mc();
        n && r ? t = () => {
            n(), r()
        } : (n && n(), r && r())
    }
    return t
}

function ph() {
    const e = hh(!0);
    return e ? (e(), !1) : !0
}
class Xt {
    constructor(t) {
        this.isMounted = !1, this.node = t
    }
    update() {}
}

function Lc(e, t) {
    const n = "pointer" + (t ? "enter" : "leave"),
        r = "onHover" + (t ? "Start" : "End"),
        s = (i, o) => {
            if (i.pointerType === "touch" || ph()) return;
            const a = e.getProps();
            e.animationState && a.whileHover && e.animationState.setActive("whileHover", t), a[r] && U.update(() => a[r](i, o))
        };
    return ht(e.current, n, s, {
        passive: !e.getProps()[r]
    })
}
class Fx extends Xt {
    mount() {
        this.unmount = zt(Lc(this.node, !0), Lc(this.node, !1))
    }
    unmount() {}
}
class Ix extends Xt {
    constructor() {
        super(...arguments), this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }!t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
    }
    mount() {
        this.unmount = zt(ft(this.node.current, "focus", () => this.onFocus()), ft(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
const gh = (e, t) => t ? e === t ? !0 : gh(e, t.parentElement) : !1;

function Ro(e, t) {
    if (!t) return;
    const n = new PointerEvent("pointer" + e);
    t(n, ro(n))
}
class Ox extends Xt {
    constructor() {
        super(...arguments), this.removeStartListeners = ne, this.removeEndListeners = ne, this.removeAccessibleListeners = ne, this.startPointerPress = (t, n) => {
            if (this.isPressing) return;
            this.removeEndListeners();
            const r = this.node.getProps(),
                i = ht(window, "pointerup", (a, u) => {
                    if (!this.checkPressEnd()) return;
                    const {
                        onTap: c,
                        onTapCancel: d,
                        globalTapTarget: f
                    } = this.node.getProps();
                    U.update(() => {
                        !f && !gh(this.node.current, a.target) ? d && d(a, u) : c && c(a, u)
                    })
                }, {
                    passive: !(r.onTap || r.onPointerUp)
                }),
                o = ht(window, "pointercancel", (a, u) => this.cancelPress(a, u), {
                    passive: !(r.onTapCancel || r.onPointerCancel)
                });
            this.removeEndListeners = zt(i, o), this.startPress(t, n)
        }, this.startAccessiblePress = () => {
            const t = i => {
                    if (i.key !== "Enter" || this.isPressing) return;
                    const o = a => {
                        a.key !== "Enter" || !this.checkPressEnd() || Ro("up", (u, c) => {
                            const {
                                onTap: d
                            } = this.node.getProps();
                            d && U.update(() => d(u, c))
                        })
                    };
                    this.removeEndListeners(), this.removeEndListeners = ft(this.node.current, "keyup", o), Ro("down", (a, u) => {
                        this.startPress(a, u)
                    })
                },
                n = ft(this.node.current, "keydown", t),
                r = () => {
                    this.isPressing && Ro("cancel", (i, o) => this.cancelPress(i, o))
                },
                s = ft(this.node.current, "blur", r);
            this.removeAccessibleListeners = zt(n, s)
        }
    }
    startPress(t, n) {
        this.isPressing = !0;
        const {
            onTapStart: r,
            whileTap: s
        } = this.node.getProps();
        s && this.node.animationState && this.node.animationState.setActive("whileTap", !0), r && U.update(() => r(t, n))
    }
    checkPressEnd() {
        return this.removeEndListeners(), this.isPressing = !1, this.node.getProps().whileTap && this.node.animationState && this.node.animationState.setActive("whileTap", !1), !ph()
    }
    cancelPress(t, n) {
        if (!this.checkPressEnd()) return;
        const {
            onTapCancel: r
        } = this.node.getProps();
        r && U.update(() => r(t, n))
    }
    mount() {
        const t = this.node.getProps(),
            n = ht(t.globalTapTarget ? window : this.node.current, "pointerdown", this.startPointerPress, {
                passive: !(t.onTapStart || t.onPointerStart)
            }),
            r = ft(this.node.current, "focus", this.startAccessiblePress);
        this.removeStartListeners = zt(n, r)
    }
    unmount() {
        this.removeStartListeners(), this.removeEndListeners(), this.removeAccessibleListeners()
    }
}
const Ol = new WeakMap,
    Vo = new WeakMap,
    zx = e => {
        const t = Ol.get(e.target);
        t && t(e)
    },
    Bx = e => {
        e.forEach(zx)
    };

function Ux({
    root: e,
    ...t
}) {
    const n = e || document;
    Vo.has(n) || Vo.set(n, {});
    const r = Vo.get(n),
        s = JSON.stringify(t);
    return r[s] || (r[s] = new IntersectionObserver(Bx, {
        root: e,
        ...t
    })), r[s]
}

function $x(e, t, n) {
    const r = Ux(t);
    return Ol.set(e, n), r.observe(e), () => {
        Ol.delete(e), r.unobserve(e)
    }
}
const Hx = {
    some: 0,
    all: 1
};
class Wx extends Xt {
    constructor() {
        super(...arguments), this.hasEnteredView = !1, this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {
            viewport: t = {}
        } = this.node.getProps(), {
            root: n,
            margin: r,
            amount: s = "some",
            once: i
        } = t, o = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof s == "number" ? s : Hx[s]
        }, a = u => {
            const {
                isIntersecting: c
            } = u;
            if (this.isInView === c || (this.isInView = c, i && !c && this.hasEnteredView)) return;
            c && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", c);
            const {
                onViewportEnter: d,
                onViewportLeave: f
            } = this.node.getProps(), m = c ? d : f;
            m && m(u)
        };
        return $x(this.node.current, o, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u") return;
        const {
            props: t,
            prevProps: n
        } = this.node;
        ["amount", "margin", "root"].some(Gx(t, n)) && this.startObserver()
    }
    unmount() {}
}

function Gx({
    viewport: e = {}
}, {
    viewport: t = {}
} = {}) {
    return n => e[n] !== t[n]
}
const Kx = {
    inView: {
        Feature: Wx
    },
    tap: {
        Feature: Ox
    },
    focus: {
        Feature: Ix
    },
    hover: {
        Feature: Fx
    }
};

function xh(e, t) {
    if (!Array.isArray(t)) return !1;
    const n = t.length;
    if (n !== e.length) return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r]) return !1;
    return !0
}

function Yx(e) {
    const t = {};
    return e.values.forEach((n, r) => t[r] = n.get()), t
}

function Qx(e) {
    const t = {};
    return e.values.forEach((n, r) => t[r] = n.getVelocity()), t
}

function so(e, t, n) {
    const r = e.getProps();
    return su(r, t, n !== void 0 ? n : r.custom, Yx(e), Qx(e))
}
let Ci = ne;
const hn = e => e * 1e3,
    pt = e => e / 1e3,
    Xx = {
        current: !1
    },
    yh = e => Array.isArray(e) && typeof e[0] == "number";

function vh(e) {
    return !!(!e || typeof e == "string" && wh[e] || yh(e) || Array.isArray(e) && e.every(vh))
}
const kr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
    wh = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: kr([0, .65, .55, 1]),
        circOut: kr([.55, 0, 1, .45]),
        backIn: kr([.31, .01, .66, -.59]),
        backOut: kr([.33, 1.53, .69, .99])
    };

function Sh(e) {
    if (e) return yh(e) ? kr(e) : Array.isArray(e) ? e.map(Sh) : wh[e]
}

function Zx(e, t, n, {
    delay: r = 0,
    duration: s,
    repeat: i = 0,
    repeatType: o = "loop",
    ease: a,
    times: u
} = {}) {
    const c = {
        [t]: n
    };
    u && (c.offset = u);
    const d = Sh(a);
    return Array.isArray(d) && (c.easing = d), e.animate(c, {
        delay: r,
        duration: s,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: i + 1,
        direction: o === "reverse" ? "alternate" : "normal"
    })
}

function Jx(e, {
    repeat: t,
    repeatType: n = "loop"
}) {
    const r = t && n !== "loop" && t % 2 === 1 ? 0 : e.length - 1;
    return e[r]
}
const Nh = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
    qx = 1e-7,
    ey = 12;

function ty(e, t, n, r, s) {
    let i, o, a = 0;
    do o = t + (n - t) / 2, i = Nh(o, r, s) - e, i > 0 ? n = o : t = o; while (Math.abs(i) > qx && ++a < ey);
    return o
}

function ms(e, t, n, r) {
    if (e === t && n === r) return ne;
    const s = i => ty(i, 0, 1, e, n);
    return i => i === 0 || i === 1 ? i : Nh(s(i), t, r)
}
const ny = ms(.42, 0, 1, 1),
    ry = ms(0, 0, .58, 1),
    jh = ms(.42, 0, .58, 1),
    sy = e => Array.isArray(e) && typeof e[0] != "number",
    kh = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
    Ch = e => t => 1 - e(1 - t),
    iu = e => 1 - Math.sin(Math.acos(e)),
    Ph = Ch(iu),
    iy = kh(iu),
    Th = ms(.33, 1.53, .69, .99),
    ou = Ch(Th),
    oy = kh(ou),
    ly = e => (e *= 2) < 1 ? .5 * ou(e) : .5 * (2 - Math.pow(2, -10 * (e - 1))),
    Dc = {
        linear: ne,
        easeIn: ny,
        easeInOut: jh,
        easeOut: ry,
        circIn: iu,
        circInOut: iy,
        circOut: Ph,
        backIn: ou,
        backInOut: oy,
        backOut: Th,
        anticipate: ly
    },
    Rc = e => {
        if (Array.isArray(e)) {
            Ci(e.length === 4);
            const [t, n, r, s] = e;
            return ms(t, n, r, s)
        } else if (typeof e == "string") return Ci(Dc[e] !== void 0), Dc[e];
        return e
    },
    lu = (e, t) => n => !!(ds(n) && cx.test(n) && n.startsWith(e) || t && Object.prototype.hasOwnProperty.call(n, t)),
    Eh = (e, t, n) => r => {
        if (!ds(r)) return r;
        const [s, i, o, a] = r.match(no);
        return {
            [e]: parseFloat(s),
            [t]: parseFloat(i),
            [n]: parseFloat(o),
            alpha: a !== void 0 ? parseFloat(a) : 1
        }
    },
    ay = e => Ht(0, 255, e),
    _o = { ...Cn,
        transform: e => Math.round(ay(e))
    },
    cn = {
        test: lu("rgb", "red"),
        parse: Eh("red", "green", "blue"),
        transform: ({
            red: e,
            green: t,
            blue: n,
            alpha: r = 1
        }) => "rgba(" + _o.transform(e) + ", " + _o.transform(t) + ", " + _o.transform(n) + ", " + Vr(Rr.transform(r)) + ")"
    };

function uy(e) {
    let t = "",
        n = "",
        r = "",
        s = "";
    return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), s = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), s = e.substring(4, 5), t += t, n += n, r += r, s += s), {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: s ? parseInt(s, 16) / 255 : 1
    }
}
const zl = {
        test: lu("#"),
        parse: uy,
        transform: cn.transform
    },
    Bn = {
        test: lu("hsl", "hue"),
        parse: Eh("hue", "saturation", "lightness"),
        transform: ({
            hue: e,
            saturation: t,
            lightness: n,
            alpha: r = 1
        }) => "hsla(" + Math.round(e) + ", " + lt.transform(Vr(t)) + ", " + lt.transform(Vr(n)) + ", " + Vr(Rr.transform(r)) + ")"
    },
    ve = {
        test: e => cn.test(e) || zl.test(e) || Bn.test(e),
        parse: e => cn.test(e) ? cn.parse(e) : Bn.test(e) ? Bn.parse(e) : zl.parse(e),
        transform: e => ds(e) ? e : e.hasOwnProperty("red") ? cn.transform(e) : Bn.transform(e)
    },
    Q = (e, t, n) => -n * e + n * t + e;

function Fo(e, t, n) {
    return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}

function cy({
    hue: e,
    saturation: t,
    lightness: n,
    alpha: r
}) {
    e /= 360, t /= 100, n /= 100;
    let s = 0,
        i = 0,
        o = 0;
    if (!t) s = i = o = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t,
            u = 2 * n - a;
        s = Fo(u, a, e + 1 / 3), i = Fo(u, a, e), o = Fo(u, a, e - 1 / 3)
    }
    return {
        red: Math.round(s * 255),
        green: Math.round(i * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}
const Io = (e, t, n) => {
        const r = e * e;
        return Math.sqrt(Math.max(0, n * (t * t - r) + r))
    },
    dy = [zl, cn, Bn],
    fy = e => dy.find(t => t.test(e));

function Vc(e) {
    const t = fy(e);
    let n = t.parse(e);
    return t === Bn && (n = cy(n)), n
}
const bh = (e, t) => {
    const n = Vc(e),
        r = Vc(t),
        s = { ...n
        };
    return i => (s.red = Io(n.red, r.red, i), s.green = Io(n.green, r.green, i), s.blue = Io(n.blue, r.blue, i), s.alpha = Q(n.alpha, r.alpha, i), cn.transform(s))
};

function my(e) {
    var t, n;
    return isNaN(e) && ds(e) && (((t = e.match(no)) === null || t === void 0 ? void 0 : t.length) || 0) + (((n = e.match(th)) === null || n === void 0 ? void 0 : n.length) || 0) > 0
}
const Ah = {
        regex: ax,
        countKey: "Vars",
        token: "${v}",
        parse: ne
    },
    Mh = {
        regex: th,
        countKey: "Colors",
        token: "${c}",
        parse: ve.parse
    },
    Lh = {
        regex: no,
        countKey: "Numbers",
        token: "${n}",
        parse: Cn.parse
    };

function Oo(e, {
    regex: t,
    countKey: n,
    token: r,
    parse: s
}) {
    const i = e.tokenised.match(t);
    i && (e["num" + n] = i.length, e.tokenised = e.tokenised.replace(t, r), e.values.push(...i.map(s)))
}

function Pi(e) {
    const t = e.toString(),
        n = {
            value: t,
            tokenised: t,
            values: [],
            numVars: 0,
            numColors: 0,
            numNumbers: 0
        };
    return n.value.includes("var(--") && Oo(n, Ah), Oo(n, Mh), Oo(n, Lh), n
}

function Dh(e) {
    return Pi(e).values
}

function Rh(e) {
    const {
        values: t,
        numColors: n,
        numVars: r,
        tokenised: s
    } = Pi(e), i = t.length;
    return o => {
        let a = s;
        for (let u = 0; u < i; u++) u < r ? a = a.replace(Ah.token, o[u]) : u < r + n ? a = a.replace(Mh.token, ve.transform(o[u])) : a = a.replace(Lh.token, Vr(o[u]));
        return a
    }
}
const hy = e => typeof e == "number" ? 0 : e;

function py(e) {
    const t = Dh(e);
    return Rh(e)(t.map(hy))
}
const Wt = {
        test: my,
        parse: Dh,
        createTransformer: Rh,
        getAnimatableNone: py
    },
    Vh = (e, t) => n => `${n>0?t:e}`;

function _h(e, t) {
    return typeof e == "number" ? n => Q(e, t, n) : ve.test(e) ? bh(e, t) : e.startsWith("var(") ? Vh(e, t) : Ih(e, t)
}
const Fh = (e, t) => {
        const n = [...e],
            r = n.length,
            s = e.map((i, o) => _h(i, t[o]));
        return i => {
            for (let o = 0; o < r; o++) n[o] = s[o](i);
            return n
        }
    },
    gy = (e, t) => {
        const n = { ...e,
                ...t
            },
            r = {};
        for (const s in n) e[s] !== void 0 && t[s] !== void 0 && (r[s] = _h(e[s], t[s]));
        return s => {
            for (const i in r) n[i] = r[i](s);
            return n
        }
    },
    Ih = (e, t) => {
        const n = Wt.createTransformer(t),
            r = Pi(e),
            s = Pi(t);
        return r.numVars === s.numVars && r.numColors === s.numColors && r.numNumbers >= s.numNumbers ? zt(Fh(r.values, s.values), n) : Vh(e, t)
    },
    ss = (e, t, n) => {
        const r = t - e;
        return r === 0 ? 1 : (n - e) / r
    },
    _c = (e, t) => n => Q(e, t, n);

function xy(e) {
    return typeof e == "number" ? _c : typeof e == "string" ? ve.test(e) ? bh : Ih : Array.isArray(e) ? Fh : typeof e == "object" ? gy : _c
}

function yy(e, t, n) {
    const r = [],
        s = n || xy(e[0]),
        i = e.length - 1;
    for (let o = 0; o < i; o++) {
        let a = s(e[o], e[o + 1]);
        if (t) {
            const u = Array.isArray(t) ? t[o] || ne : t;
            a = zt(u, a)
        }
        r.push(a)
    }
    return r
}

function Oh(e, t, {
    clamp: n = !0,
    ease: r,
    mixer: s
} = {}) {
    const i = e.length;
    if (Ci(i === t.length), i === 1) return () => t[0];
    e[0] > e[i - 1] && (e = [...e].reverse(), t = [...t].reverse());
    const o = yy(t, r, s),
        a = o.length,
        u = c => {
            let d = 0;
            if (a > 1)
                for (; d < e.length - 2 && !(c < e[d + 1]); d++);
            const f = ss(e[d], e[d + 1], c);
            return o[d](f)
        };
    return n ? c => u(Ht(e[0], e[i - 1], c)) : u
}

function vy(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const s = ss(0, t, r);
        e.push(Q(n, 1, s))
    }
}

function wy(e) {
    const t = [0];
    return vy(t, e.length - 1), t
}

function Sy(e, t) {
    return e.map(n => n * t)
}

function Ny(e, t) {
    return e.map(() => t || jh).splice(0, e.length - 1)
}

function Ti({
    duration: e = 300,
    keyframes: t,
    times: n,
    ease: r = "easeInOut"
}) {
    const s = sy(r) ? r.map(Rc) : Rc(r),
        i = {
            done: !1,
            value: t[0]
        },
        o = Sy(n && n.length === t.length ? n : wy(t), e),
        a = Oh(o, t, {
            ease: Array.isArray(s) ? s : Ny(t, s)
        });
    return {
        calculatedDuration: e,
        next: u => (i.value = a(u), i.done = u >= e, i)
    }
}

function zh(e, t) {
    return t ? e * (1e3 / t) : 0
}
const jy = 5;

function Bh(e, t, n) {
    const r = Math.max(t - jy, 0);
    return zh(n - e(r), t - r)
}
const zo = .001,
    ky = .01,
    Cy = 10,
    Py = .05,
    Ty = 1;

function Ey({
    duration: e = 800,
    bounce: t = .25,
    velocity: n = 0,
    mass: r = 1
}) {
    let s, i, o = 1 - t;
    o = Ht(Py, Ty, o), e = Ht(ky, Cy, pt(e)), o < 1 ? (s = c => {
        const d = c * o,
            f = d * e,
            m = d - n,
            x = Bl(c, o),
            y = Math.exp(-f);
        return zo - m / x * y
    }, i = c => {
        const f = c * o * e,
            m = f * n + n,
            x = Math.pow(o, 2) * Math.pow(c, 2) * e,
            y = Math.exp(-f),
            v = Bl(Math.pow(c, 2), o);
        return (-s(c) + zo > 0 ? -1 : 1) * ((m - x) * y) / v
    }) : (s = c => {
        const d = Math.exp(-c * e),
            f = (c - n) * e + 1;
        return -zo + d * f
    }, i = c => {
        const d = Math.exp(-c * e),
            f = (n - c) * (e * e);
        return d * f
    });
    const a = 5 / e,
        u = Ay(s, i, a);
    if (e = hn(e), isNaN(u)) return {
        stiffness: 100,
        damping: 10,
        duration: e
    }; {
        const c = Math.pow(u, 2) * r;
        return {
            stiffness: c,
            damping: o * 2 * Math.sqrt(r * c),
            duration: e
        }
    }
}
const by = 12;

function Ay(e, t, n) {
    let r = n;
    for (let s = 1; s < by; s++) r = r - e(r) / t(r);
    return r
}

function Bl(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const My = ["duration", "bounce"],
    Ly = ["stiffness", "damping", "mass"];

function Fc(e, t) {
    return t.some(n => e[n] !== void 0)
}

function Dy(e) {
    let t = {
        velocity: 0,
        stiffness: 100,
        damping: 10,
        mass: 1,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!Fc(e, Ly) && Fc(e, My)) {
        const n = Ey(e);
        t = { ...t,
            ...n,
            mass: 1
        }, t.isResolvedFromDuration = !0
    }
    return t
}

function Uh({
    keyframes: e,
    restDelta: t,
    restSpeed: n,
    ...r
}) {
    const s = e[0],
        i = e[e.length - 1],
        o = {
            done: !1,
            value: s
        },
        {
            stiffness: a,
            damping: u,
            mass: c,
            duration: d,
            velocity: f,
            isResolvedFromDuration: m
        } = Dy({ ...r,
            velocity: -pt(r.velocity || 0)
        }),
        x = f || 0,
        y = u / (2 * Math.sqrt(a * c)),
        v = i - s,
        j = pt(Math.sqrt(a / c)),
        g = Math.abs(v) < 5;
    n || (n = g ? .01 : 2), t || (t = g ? .005 : .5);
    let h;
    if (y < 1) {
        const p = Bl(j, y);
        h = w => {
            const S = Math.exp(-y * j * w);
            return i - S * ((x + y * j * v) / p * Math.sin(p * w) + v * Math.cos(p * w))
        }
    } else if (y === 1) h = p => i - Math.exp(-j * p) * (v + (x + j * v) * p);
    else {
        const p = j * Math.sqrt(y * y - 1);
        h = w => {
            const S = Math.exp(-y * j * w),
                T = Math.min(p * w, 300);
            return i - S * ((x + y * j * v) * Math.sinh(T) + p * v * Math.cosh(T)) / p
        }
    }
    return {
        calculatedDuration: m && d || null,
        next: p => {
            const w = h(p);
            if (m) o.done = p >= d;
            else {
                let S = x;
                p !== 0 && (y < 1 ? S = Bh(h, p, w) : S = 0);
                const T = Math.abs(S) <= n,
                    k = Math.abs(i - w) <= t;
                o.done = T && k
            }
            return o.value = o.done ? i : w, o
        }
    }
}

function Ic({
    keyframes: e,
    velocity: t = 0,
    power: n = .8,
    timeConstant: r = 325,
    bounceDamping: s = 10,
    bounceStiffness: i = 500,
    modifyTarget: o,
    min: a,
    max: u,
    restDelta: c = .5,
    restSpeed: d
}) {
    const f = e[0],
        m = {
            done: !1,
            value: f
        },
        x = C => a !== void 0 && C < a || u !== void 0 && C > u,
        y = C => a === void 0 ? u : u === void 0 || Math.abs(a - C) < Math.abs(u - C) ? a : u;
    let v = n * t;
    const j = f + v,
        g = o === void 0 ? j : o(j);
    g !== j && (v = g - f);
    const h = C => -v * Math.exp(-C / r),
        p = C => g + h(C),
        w = C => {
            const A = h(C),
                M = p(C);
            m.done = Math.abs(A) <= c, m.value = m.done ? g : M
        };
    let S, T;
    const k = C => {
        x(m.value) && (S = C, T = Uh({
            keyframes: [m.value, y(m.value)],
            velocity: Bh(p, C, m.value),
            damping: s,
            stiffness: i,
            restDelta: c,
            restSpeed: d
        }))
    };
    return k(0), {
        calculatedDuration: null,
        next: C => {
            let A = !1;
            return !T && S === void 0 && (A = !0, w(C), k(C)), S !== void 0 && C > S ? T.next(C - S) : (!A && w(C), m)
        }
    }
}
const Ry = e => {
        const t = ({
            timestamp: n
        }) => e(n);
        return {
            start: () => U.update(t, !0),
            stop: () => St(t),
            now: () => ge.isProcessing ? ge.timestamp : performance.now()
        }
    },
    Oc = 2e4;

function zc(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Oc;) t += n, r = e.next(t);
    return t >= Oc ? 1 / 0 : t
}
const Vy = {
    decay: Ic,
    inertia: Ic,
    tween: Ti,
    keyframes: Ti,
    spring: Uh
};

function Ei({
    autoplay: e = !0,
    delay: t = 0,
    driver: n = Ry,
    keyframes: r,
    type: s = "keyframes",
    repeat: i = 0,
    repeatDelay: o = 0,
    repeatType: a = "loop",
    onPlay: u,
    onStop: c,
    onComplete: d,
    onUpdate: f,
    ...m
}) {
    let x = 1,
        y = !1,
        v, j;
    const g = () => {
        j = new Promise(R => {
            v = R
        })
    };
    g();
    let h;
    const p = Vy[s] || Ti;
    let w;
    p !== Ti && typeof r[0] != "number" && (w = Oh([0, 100], r, {
        clamp: !1
    }), r = [0, 100]);
    const S = p({ ...m,
        keyframes: r
    });
    let T;
    a === "mirror" && (T = p({ ...m,
        keyframes: [...r].reverse(),
        velocity: -(m.velocity || 0)
    }));
    let k = "idle",
        C = null,
        A = null,
        M = null;
    S.calculatedDuration === null && i && (S.calculatedDuration = zc(S));
    const {
        calculatedDuration: K
    } = S;
    let J = 1 / 0,
        ae = 1 / 0;
    K !== null && (J = K + o, ae = J * (i + 1) - o);
    let re = 0;
    const et = R => {
            if (A === null) return;
            x > 0 && (A = Math.min(A, R)), x < 0 && (A = Math.min(R - ae / x, A)), C !== null ? re = C : re = Math.round(R - A) * x;
            const W = re - t * (x >= 0 ? 1 : -1),
                Zt = x >= 0 ? W < 0 : W > ae;
            re = Math.max(W, 0), k === "finished" && C === null && (re = ae);
            let tt = re,
                Pn = S;
            if (i) {
                const io = Math.min(re, ae) / J;
                let ps = Math.floor(io),
                    qt = io % 1;
                !qt && io >= 1 && (qt = 1), qt === 1 && ps--, ps = Math.min(ps, i + 1), !!(ps % 2) && (a === "reverse" ? (qt = 1 - qt, o && (qt -= o / J)) : a === "mirror" && (Pn = T)), tt = Ht(0, 1, qt) * J
            }
            const Ae = Zt ? {
                done: !1,
                value: r[0]
            } : Pn.next(tt);
            w && (Ae.value = w(Ae.value));
            let {
                done: Jt
            } = Ae;
            !Zt && K !== null && (Jt = x >= 0 ? re >= ae : re <= 0);
            const vp = C === null && (k === "finished" || k === "running" && Jt);
            return f && f(Ae.value), vp && E(), Ae
        },
        ee = () => {
            h && h.stop(), h = void 0
        },
        Ie = () => {
            k = "idle", ee(), v(), g(), A = M = null
        },
        E = () => {
            k = "finished", d && d(), ee(), v()
        },
        D = () => {
            if (y) return;
            h || (h = n(et));
            const R = h.now();
            u && u(), C !== null ? A = R - C : (!A || k === "finished") && (A = R), k === "finished" && g(), M = A, C = null, k = "running", h.start()
        };
    e && D();
    const V = {
        then(R, W) {
            return j.then(R, W)
        },
        get time() {
            return pt(re)
        },
        set time(R) {
            R = hn(R), re = R, C !== null || !h || x === 0 ? C = R : A = h.now() - R / x
        },
        get duration() {
            const R = S.calculatedDuration === null ? zc(S) : S.calculatedDuration;
            return pt(R)
        },
        get speed() {
            return x
        },
        set speed(R) {
            R === x || !h || (x = R, V.time = pt(re))
        },
        get state() {
            return k
        },
        play: D,
        pause: () => {
            k = "paused", C = re
        },
        stop: () => {
            y = !0, k !== "idle" && (k = "idle", c && c(), Ie())
        },
        cancel: () => {
            M !== null && et(M), Ie()
        },
        complete: () => {
            k = "finished"
        },
        sample: R => (A = 0, et(R))
    };
    return V
}

function _y(e) {
    let t;
    return () => (t === void 0 && (t = e()), t)
}
const Fy = _y(() => Object.hasOwnProperty.call(Element.prototype, "animate")),
    Iy = new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"]),
    Vs = 10,
    Oy = 2e4,
    zy = (e, t) => t.type === "spring" || e === "backgroundColor" || !vh(t.ease);

function By(e, t, {
    onUpdate: n,
    onComplete: r,
    ...s
}) {
    if (!(Fy() && Iy.has(t) && !s.repeatDelay && s.repeatType !== "mirror" && s.damping !== 0 && s.type !== "inertia")) return !1;
    let o = !1,
        a, u, c = !1;
    const d = () => {
        u = new Promise(p => {
            a = p
        })
    };
    d();
    let {
        keyframes: f,
        duration: m = 300,
        ease: x,
        times: y
    } = s;
    if (zy(t, s)) {
        const p = Ei({ ...s,
            repeat: 0,
            delay: 0
        });
        let w = {
            done: !1,
            value: f[0]
        };
        const S = [];
        let T = 0;
        for (; !w.done && T < Oy;) w = p.sample(T), S.push(w.value), T += Vs;
        y = void 0, f = S, m = T - Vs, x = "linear"
    }
    const v = Zx(e.owner.current, t, f, { ...s,
            duration: m,
            ease: x,
            times: y
        }),
        j = () => {
            c = !1, v.cancel()
        },
        g = () => {
            c = !0, U.update(j), a(), d()
        };
    return v.onfinish = () => {
        c || (e.set(Jx(f, s)), r && r(), g())
    }, {
        then(p, w) {
            return u.then(p, w)
        },
        attachTimeline(p) {
            return v.timeline = p, v.onfinish = null, ne
        },
        get time() {
            return pt(v.currentTime || 0)
        },
        set time(p) {
            v.currentTime = hn(p)
        },
        get speed() {
            return v.playbackRate
        },
        set speed(p) {
            v.playbackRate = p
        },
        get duration() {
            return pt(m)
        },
        play: () => {
            o || (v.play(), St(j))
        },
        pause: () => v.pause(),
        stop: () => {
            if (o = !0, v.playState === "idle") return;
            const {
                currentTime: p
            } = v;
            if (p) {
                const w = Ei({ ...s,
                    autoplay: !1
                });
                e.setWithVelocity(w.sample(p - Vs).value, w.sample(p).value, Vs)
            }
            g()
        },
        complete: () => {
            c || v.finish()
        },
        cancel: g
    }
}

function Uy({
    keyframes: e,
    delay: t,
    onUpdate: n,
    onComplete: r
}) {
    const s = () => (n && n(e[e.length - 1]), r && r(), {
        time: 0,
        speed: 1,
        duration: 0,
        play: ne,
        pause: ne,
        stop: ne,
        then: i => (i(), Promise.resolve()),
        cancel: ne,
        complete: ne
    });
    return t ? Ei({
        keyframes: [0, 1],
        duration: 0,
        delay: t,
        onComplete: s
    }) : s()
}
const $y = {
        type: "spring",
        stiffness: 500,
        damping: 25,
        restSpeed: 10
    },
    Hy = e => ({
        type: "spring",
        stiffness: 550,
        damping: e === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    }),
    Wy = {
        type: "keyframes",
        duration: .8
    },
    Gy = {
        type: "keyframes",
        ease: [.25, .1, .35, 1],
        duration: .3
    },
    Ky = (e, {
        keyframes: t
    }) => t.length > 2 ? Wy : kn.has(e) ? e.startsWith("scale") ? Hy(t[1]) : $y : Gy,
    Ul = (e, t) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && (Wt.test(t) || t === "0") && !t.startsWith("url(")),
    Yy = new Set(["brightness", "contrast", "saturate", "opacity"]);

function Qy(e) {
    const [t, n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow") return e;
    const [r] = n.match(no) || [];
    if (!r) return e;
    const s = n.replace(r, "");
    let i = Yy.has(t) ? 1 : 0;
    return r !== n && (i *= 100), t + "(" + i + s + ")"
}
const Xy = /([a-z-]*)\(.*?\)/g,
    $l = { ...Wt,
        getAnimatableNone: e => {
            const t = e.match(Xy);
            return t ? t.map(Qy).join(" ") : e
        }
    },
    Zy = { ...nh,
        color: ve,
        backgroundColor: ve,
        outlineColor: ve,
        fill: ve,
        stroke: ve,
        borderColor: ve,
        borderTopColor: ve,
        borderRightColor: ve,
        borderBottomColor: ve,
        borderLeftColor: ve,
        filter: $l,
        WebkitFilter: $l
    },
    au = e => Zy[e];

function $h(e, t) {
    let n = au(e);
    return n !== $l && (n = Wt), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const Hh = e => /^0[^.\s]+$/.test(e);

function Jy(e) {
    if (typeof e == "number") return e === 0;
    if (e !== null) return e === "none" || e === "0" || Hh(e)
}

function qy(e, t, n, r) {
    const s = Ul(t, n);
    let i;
    Array.isArray(n) ? i = [...n] : i = [null, n];
    const o = r.from !== void 0 ? r.from : e.get();
    let a;
    const u = [];
    for (let c = 0; c < i.length; c++) i[c] === null && (i[c] = c === 0 ? o : i[c - 1]), Jy(i[c]) && u.push(c), typeof i[c] == "string" && i[c] !== "none" && i[c] !== "0" && (a = i[c]);
    if (s && u.length && a)
        for (let c = 0; c < u.length; c++) {
            const d = u[c];
            i[d] = $h(t, a)
        }
    return i
}

function ev({
    when: e,
    delay: t,
    delayChildren: n,
    staggerChildren: r,
    staggerDirection: s,
    repeat: i,
    repeatType: o,
    repeatDelay: a,
    from: u,
    elapsed: c,
    ...d
}) {
    return !!Object.keys(d).length
}

function uu(e, t) {
    return e[t] || e.default || e
}
const tv = {
        skipAnimations: !1
    },
    cu = (e, t, n, r = {}) => s => {
        const i = uu(r, e) || {},
            o = i.delay || r.delay || 0;
        let {
            elapsed: a = 0
        } = r;
        a = a - hn(o);
        const u = qy(t, e, n, i),
            c = u[0],
            d = u[u.length - 1],
            f = Ul(e, c),
            m = Ul(e, d);
        let x = {
            keyframes: u,
            velocity: t.getVelocity(),
            ease: "easeOut",
            ...i,
            delay: -a,
            onUpdate: y => {
                t.set(y), i.onUpdate && i.onUpdate(y)
            },
            onComplete: () => {
                s(), i.onComplete && i.onComplete()
            }
        };
        if (ev(i) || (x = { ...x,
                ...Ky(e, x)
            }), x.duration && (x.duration = hn(x.duration)), x.repeatDelay && (x.repeatDelay = hn(x.repeatDelay)), !f || !m || Xx.current || i.type === !1 || tv.skipAnimations) return Uy(x);
        if (!r.isHandoff && t.owner && t.owner.current instanceof HTMLElement && !t.owner.getProps().onUpdate) {
            const y = By(t, e, x);
            if (y) return y
        }
        return Ei(x)
    };

function bi(e) {
    return !!(be(e) && e.add)
}
const Wh = e => /^\-?\d*\.?\d+$/.test(e);

function du(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}

function fu(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
class mu {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return du(this.subscriptions, t), () => fu(this.subscriptions, t)
    }
    notify(t, n, r) {
        const s = this.subscriptions.length;
        if (s)
            if (s === 1) this.subscriptions[0](t, n, r);
            else
                for (let i = 0; i < s; i++) {
                    const o = this.subscriptions[i];
                    o && o(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const nv = e => !isNaN(parseFloat(e));
class rv {
    constructor(t, n = {}) {
        this.version = "10.18.0", this.timeDelta = 0, this.lastUpdated = 0, this.canTrackVelocity = !1, this.events = {}, this.updateAndNotify = (r, s = !0) => {
            this.prev = this.current, this.current = r;
            const {
                delta: i,
                timestamp: o
            } = ge;
            this.lastUpdated !== o && (this.timeDelta = i, this.lastUpdated = o, U.postRender(this.scheduleVelocityCheck)), this.prev !== this.current && this.events.change && this.events.change.notify(this.current), this.events.velocityChange && this.events.velocityChange.notify(this.getVelocity()), s && this.events.renderRequest && this.events.renderRequest.notify(this.current)
        }, this.scheduleVelocityCheck = () => U.postRender(this.velocityCheck), this.velocityCheck = ({
            timestamp: r
        }) => {
            r !== this.lastUpdated && (this.prev = this.current, this.events.velocityChange && this.events.velocityChange.notify(this.getVelocity()))
        }, this.hasAnimated = !1, this.prev = this.current = t, this.canTrackVelocity = nv(this.current), this.owner = n.owner
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new mu);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(), U.read(() => {
                this.events.change.getSize() || this.stop()
            })
        } : r
    }
    clearListeners() {
        for (const t in this.events) this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t, this.stopPassiveEffect = n
    }
    set(t, n = !0) {
        !n || !this.passiveEffect ? this.updateAndNotify(t, n) : this.passiveEffect(t, this.updateAndNotify)
    }
    setWithVelocity(t, n, r) {
        this.set(n), this.prev = t, this.timeDelta = r
    }
    jump(t) {
        this.updateAndNotify(t), this.prev = t, this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        return this.canTrackVelocity ? zh(parseFloat(this.current) - parseFloat(this.prev), this.timeDelta) : 0
    }
    start(t) {
        return this.stop(), new Promise(n => {
            this.hasAnimated = !0, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify()
        }).then(() => {
            this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
        })
    }
    stop() {
        this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
}

function rr(e, t) {
    return new rv(e, t)
}
const Gh = e => t => t.test(e),
    sv = {
        test: e => e === "auto",
        parse: e => e
    },
    Kh = [Cn, L, lt, kt, fx, dx, sv],
    yr = e => Kh.find(Gh(e)),
    iv = [...Kh, ve, Wt],
    ov = e => iv.find(Gh(e));

function lv(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, rr(n))
}

function av(e, t) {
    const n = so(e, t);
    let {
        transitionEnd: r = {},
        transition: s = {},
        ...i
    } = n ? e.makeTargetAnimatable(n, !1) : {};
    i = { ...i,
        ...r
    };
    for (const o in i) {
        const a = Px(i[o]);
        lv(e, o, a)
    }
}

function uv(e, t, n) {
    var r, s;
    const i = Object.keys(t).filter(a => !e.hasValue(a)),
        o = i.length;
    if (o)
        for (let a = 0; a < o; a++) {
            const u = i[a],
                c = t[u];
            let d = null;
            Array.isArray(c) && (d = c[0]), d === null && (d = (s = (r = n[u]) !== null && r !== void 0 ? r : e.readValue(u)) !== null && s !== void 0 ? s : t[u]), d != null && (typeof d == "string" && (Wh(d) || Hh(d)) ? d = parseFloat(d) : !ov(d) && Wt.test(c) && (d = $h(u, c)), e.addValue(u, rr(d, {
                owner: e
            })), n[u] === void 0 && (n[u] = d), d !== null && e.setBaseTarget(u, d))
        }
}

function cv(e, t) {
    return t ? (t[e] || t.default || t).from : void 0
}

function dv(e, t, n) {
    const r = {};
    for (const s in e) {
        const i = cv(s, t);
        if (i !== void 0) r[s] = i;
        else {
            const o = n.getValue(s);
            o && (r[s] = o.get())
        }
    }
    return r
}

function fv({
    protectedKeys: e,
    needsAnimating: t
}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1, r
}

function mv(e, t) {
    const n = e.get();
    if (Array.isArray(t)) {
        for (let r = 0; r < t.length; r++)
            if (t[r] !== n) return !0
    } else return n !== t
}

function Yh(e, t, {
    delay: n = 0,
    transitionOverride: r,
    type: s
} = {}) {
    let {
        transition: i = e.getDefaultTransition(),
        transitionEnd: o,
        ...a
    } = e.makeTargetAnimatable(t);
    const u = e.getValue("willChange");
    r && (i = r);
    const c = [],
        d = s && e.animationState && e.animationState.getState()[s];
    for (const f in a) {
        const m = e.getValue(f),
            x = a[f];
        if (!m || x === void 0 || d && fv(d, f)) continue;
        const y = {
            delay: n,
            elapsed: 0,
            ...uu(i || {}, f)
        };
        if (window.HandoffAppearAnimations) {
            const g = e.getProps()[Qm];
            if (g) {
                const h = window.HandoffAppearAnimations(g, f, m, U);
                h !== null && (y.elapsed = h, y.isHandoff = !0)
            }
        }
        let v = !y.isHandoff && !mv(m, x);
        if (y.type === "spring" && (m.getVelocity() || y.velocity) && (v = !1), m.animation && (v = !1), v) continue;
        m.start(cu(f, m, x, e.shouldReduceMotion && kn.has(f) ? {
            type: !1
        } : y));
        const j = m.animation;
        bi(u) && (u.add(f), j.then(() => u.remove(f))), c.push(j)
    }
    return o && Promise.all(c).then(() => {
        o && av(e, o)
    }), c
}

function Hl(e, t, n = {}) {
    const r = so(e, t, n.custom);
    let {
        transition: s = e.getDefaultTransition() || {}
    } = r || {};
    n.transitionOverride && (s = n.transitionOverride);
    const i = r ? () => Promise.all(Yh(e, r, n)) : () => Promise.resolve(),
        o = e.variantChildren && e.variantChildren.size ? (u = 0) => {
            const {
                delayChildren: c = 0,
                staggerChildren: d,
                staggerDirection: f
            } = s;
            return hv(e, t, c + u, d, f, n)
        } : () => Promise.resolve(),
        {
            when: a
        } = s;
    if (a) {
        const [u, c] = a === "beforeChildren" ? [i, o] : [o, i];
        return u().then(() => c())
    } else return Promise.all([i(), o(n.delay)])
}

function hv(e, t, n = 0, r = 0, s = 1, i) {
    const o = [],
        a = (e.variantChildren.size - 1) * r,
        u = s === 1 ? (c = 0) => c * r : (c = 0) => a - c * r;
    return Array.from(e.variantChildren).sort(pv).forEach((c, d) => {
        c.notify("AnimationStart", t), o.push(Hl(c, t, { ...i,
            delay: n + u(d)
        }).then(() => c.notify("AnimationComplete", t)))
    }), Promise.all(o)
}

function pv(e, t) {
    return e.sortNodePosition(t)
}

function gv(e, t, n = {}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const s = t.map(i => Hl(e, i, n));
        r = Promise.all(s)
    } else if (typeof t == "string") r = Hl(e, t, n);
    else {
        const s = typeof t == "function" ? so(e, t, n.custom) : t;
        r = Promise.all(Yh(e, s, n))
    }
    return r.then(() => e.notify("AnimationComplete", t))
}
const xv = [...Qa].reverse(),
    yv = Qa.length;

function vv(e) {
    return t => Promise.all(t.map(({
        animation: n,
        options: r
    }) => gv(e, n, r)))
}

function wv(e) {
    let t = vv(e);
    const n = Nv();
    let r = !0;
    const s = (u, c) => {
        const d = so(e, c);
        if (d) {
            const {
                transition: f,
                transitionEnd: m,
                ...x
            } = d;
            u = { ...u,
                ...x,
                ...m
            }
        }
        return u
    };

    function i(u) {
        t = u(e)
    }

    function o(u, c) {
        const d = e.getProps(),
            f = e.getVariantContext(!0) || {},
            m = [],
            x = new Set;
        let y = {},
            v = 1 / 0;
        for (let g = 0; g < yv; g++) {
            const h = xv[g],
                p = n[h],
                w = d[h] !== void 0 ? d[h] : f[h],
                S = ns(w),
                T = h === c ? p.isActive : null;
            T === !1 && (v = g);
            let k = w === f[h] && w !== d[h] && S;
            if (k && r && e.manuallyAnimateOnMount && (k = !1), p.protectedKeys = { ...y
                }, !p.isActive && T === null || !w && !p.prevProp || eo(w) || typeof w == "boolean") continue;
            let A = Sv(p.prevProp, w) || h === c && p.isActive && !k && S || g > v && S,
                M = !1;
            const K = Array.isArray(w) ? w : [w];
            let J = K.reduce(s, {});
            T === !1 && (J = {});
            const {
                prevResolvedValues: ae = {}
            } = p, re = { ...ae,
                ...J
            }, et = ee => {
                A = !0, x.has(ee) && (M = !0, x.delete(ee)), p.needsAnimating[ee] = !0
            };
            for (const ee in re) {
                const Ie = J[ee],
                    E = ae[ee];
                if (y.hasOwnProperty(ee)) continue;
                let D = !1;
                ki(Ie) && ki(E) ? D = !xh(Ie, E) : D = Ie !== E, D ? Ie !== void 0 ? et(ee) : x.add(ee) : Ie !== void 0 && x.has(ee) ? et(ee) : p.protectedKeys[ee] = !0
            }
            p.prevProp = w, p.prevResolvedValues = J, p.isActive && (y = { ...y,
                ...J
            }), r && e.blockInitialAnimation && (A = !1), A && (!k || M) && m.push(...K.map(ee => ({
                animation: ee,
                options: {
                    type: h,
                    ...u
                }
            })))
        }
        if (x.size) {
            const g = {};
            x.forEach(h => {
                const p = e.getBaseTarget(h);
                p !== void 0 && (g[h] = p)
            }), m.push({
                animation: g
            })
        }
        let j = !!m.length;
        return r && (d.initial === !1 || d.initial === d.animate) && !e.manuallyAnimateOnMount && (j = !1), r = !1, j ? t(m) : Promise.resolve()
    }

    function a(u, c, d) {
        var f;
        if (n[u].isActive === c) return Promise.resolve();
        (f = e.variantChildren) === null || f === void 0 || f.forEach(x => {
            var y;
            return (y = x.animationState) === null || y === void 0 ? void 0 : y.setActive(u, c)
        }), n[u].isActive = c;
        const m = o(d, u);
        for (const x in n) n[x].protectedKeys = {};
        return m
    }
    return {
        animateChanges: o,
        setActive: a,
        setAnimateFunction: i,
        getState: () => n
    }
}

function Sv(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !xh(t, e) : !1
}

function en(e = !1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}

function Nv() {
    return {
        animate: en(!0),
        whileInView: en(),
        whileHover: en(),
        whileTap: en(),
        whileDrag: en(),
        whileFocus: en(),
        exit: en()
    }
}
class jv extends Xt {
    constructor(t) {
        super(t), t.animationState || (t.animationState = wv(t))
    }
    updateAnimationControlsSubscription() {
        const {
            animate: t
        } = this.node.getProps();
        this.unmount(), eo(t) && (this.unmount = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {
            animate: t
        } = this.node.getProps(), {
            animate: n
        } = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {}
}
let kv = 0;
class Cv extends Xt {
    constructor() {
        super(...arguments), this.id = kv++
    }
    update() {
        if (!this.node.presenceContext) return;
        const {
            isPresent: t,
            onExitComplete: n,
            custom: r
        } = this.node.presenceContext, {
            isPresent: s
        } = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === s) return;
        const i = this.node.animationState.setActive("exit", !t, {
            custom: r ? ? this.node.getProps().custom
        });
        n && !t && i.then(() => n(this.id))
    }
    mount() {
        const {
            register: t
        } = this.node.presenceContext || {};
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const Pv = {
        animation: {
            Feature: jv
        },
        exit: {
            Feature: Cv
        }
    },
    Bc = (e, t) => Math.abs(e - t);

function Tv(e, t) {
    const n = Bc(e.x, t.x),
        r = Bc(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
class Qh {
    constructor(t, n, {
        transformPagePoint: r,
        contextWindow: s,
        dragSnapToOrigin: i = !1
    } = {}) {
        if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
                if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const f = Uo(this.lastMoveEventInfo, this.history),
                    m = this.startEvent !== null,
                    x = Tv(f.offset, {
                        x: 0,
                        y: 0
                    }) >= 3;
                if (!m && !x) return;
                const {
                    point: y
                } = f, {
                    timestamp: v
                } = ge;
                this.history.push({ ...y,
                    timestamp: v
                });
                const {
                    onStart: j,
                    onMove: g
                } = this.handlers;
                m || (j && j(this.lastMoveEvent, f), this.startEvent = this.lastMoveEvent), g && g(this.lastMoveEvent, f)
            }, this.handlePointerMove = (f, m) => {
                this.lastMoveEvent = f, this.lastMoveEventInfo = Bo(m, this.transformPagePoint), U.update(this.updatePoint, !0)
            }, this.handlePointerUp = (f, m) => {
                this.end();
                const {
                    onEnd: x,
                    onSessionEnd: y,
                    resumeAnimation: v
                } = this.handlers;
                if (this.dragSnapToOrigin && v && v(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const j = Uo(f.type === "pointercancel" ? this.lastMoveEventInfo : Bo(m, this.transformPagePoint), this.history);
                this.startEvent && x && x(f, j), y && y(f, j)
            }, !fh(t)) return;
        this.dragSnapToOrigin = i, this.handlers = n, this.transformPagePoint = r, this.contextWindow = s || window;
        const o = ro(t),
            a = Bo(o, this.transformPagePoint),
            {
                point: u
            } = a,
            {
                timestamp: c
            } = ge;
        this.history = [{ ...u,
            timestamp: c
        }];
        const {
            onSessionStart: d
        } = n;
        d && d(t, Uo(a, this.history)), this.removeListeners = zt(ht(this.contextWindow, "pointermove", this.handlePointerMove), ht(this.contextWindow, "pointerup", this.handlePointerUp), ht(this.contextWindow, "pointercancel", this.handlePointerUp))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(), St(this.updatePoint)
    }
}

function Bo(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}

function Uc(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}

function Uo({
    point: e
}, t) {
    return {
        point: e,
        delta: Uc(e, Xh(t)),
        offset: Uc(e, Ev(t)),
        velocity: bv(t, .1)
    }
}

function Ev(e) {
    return e[0]
}

function Xh(e) {
    return e[e.length - 1]
}

function bv(e, t) {
    if (e.length < 2) return {
        x: 0,
        y: 0
    };
    let n = e.length - 1,
        r = null;
    const s = Xh(e);
    for (; n >= 0 && (r = e[n], !(s.timestamp - r.timestamp > hn(t)));) n--;
    if (!r) return {
        x: 0,
        y: 0
    };
    const i = pt(s.timestamp - r.timestamp);
    if (i === 0) return {
        x: 0,
        y: 0
    };
    const o = {
        x: (s.x - r.x) / i,
        y: (s.y - r.y) / i
    };
    return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o
}

function Ve(e) {
    return e.max - e.min
}

function Wl(e, t = 0, n = .01) {
    return Math.abs(e - t) <= n
}

function $c(e, t, n, r = .5) {
    e.origin = r, e.originPoint = Q(t.min, t.max, e.origin), e.scale = Ve(n) / Ve(t), (Wl(e.scale, 1, 1e-4) || isNaN(e.scale)) && (e.scale = 1), e.translate = Q(n.min, n.max, e.origin) - e.originPoint, (Wl(e.translate) || isNaN(e.translate)) && (e.translate = 0)
}

function _r(e, t, n, r) {
    $c(e.x, t.x, n.x, r ? r.originX : void 0), $c(e.y, t.y, n.y, r ? r.originY : void 0)
}

function Hc(e, t, n) {
    e.min = n.min + t.min, e.max = e.min + Ve(t)
}

function Av(e, t, n) {
    Hc(e.x, t.x, n.x), Hc(e.y, t.y, n.y)
}

function Wc(e, t, n) {
    e.min = t.min - n.min, e.max = e.min + Ve(t)
}

function Fr(e, t, n) {
    Wc(e.x, t.x, n.x), Wc(e.y, t.y, n.y)
}

function Mv(e, {
    min: t,
    max: n
}, r) {
    return t !== void 0 && e < t ? e = r ? Q(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? Q(n, e, r.max) : Math.min(e, n)), e
}

function Gc(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}

function Lv(e, {
    top: t,
    left: n,
    bottom: r,
    right: s
}) {
    return {
        x: Gc(e.x, n, s),
        y: Gc(e.y, t, r)
    }
}

function Kc(e, t) {
    let n = t.min - e.min,
        r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
        min: n,
        max: r
    }
}

function Dv(e, t) {
    return {
        x: Kc(e.x, t.x),
        y: Kc(e.y, t.y)
    }
}

function Rv(e, t) {
    let n = .5;
    const r = Ve(e),
        s = Ve(t);
    return s > r ? n = ss(t.min, t.max - r, e.min) : r > s && (n = ss(e.min, e.max - s, t.min)), Ht(0, 1, n)
}

function Vv(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n
}
const Gl = .35;

function _v(e = Gl) {
    return e === !1 ? e = 0 : e === !0 && (e = Gl), {
        x: Yc(e, "left", "right"),
        y: Yc(e, "top", "bottom")
    }
}

function Yc(e, t, n) {
    return {
        min: Qc(e, t),
        max: Qc(e, n)
    }
}

function Qc(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const Xc = () => ({
        translate: 0,
        scale: 1,
        origin: 0,
        originPoint: 0
    }),
    Un = () => ({
        x: Xc(),
        y: Xc()
    }),
    Zc = () => ({
        min: 0,
        max: 0
    }),
    se = () => ({
        x: Zc(),
        y: Zc()
    });

function ze(e) {
    return [e("x"), e("y")]
}

function Zh({
    top: e,
    left: t,
    right: n,
    bottom: r
}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}

function Fv({
    x: e,
    y: t
}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}

function Iv(e, t) {
    if (!t) return e;
    const n = t({
            x: e.left,
            y: e.top
        }),
        r = t({
            x: e.right,
            y: e.bottom
        });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}

function $o(e) {
    return e === void 0 || e === 1
}

function Kl({
    scale: e,
    scaleX: t,
    scaleY: n
}) {
    return !$o(e) || !$o(t) || !$o(n)
}

function rn(e) {
    return Kl(e) || Jh(e) || e.z || e.rotate || e.rotateX || e.rotateY
}

function Jh(e) {
    return Jc(e.x) || Jc(e.y)
}

function Jc(e) {
    return e && e !== "0%"
}

function Ai(e, t, n) {
    const r = e - n,
        s = t * r;
    return n + s
}

function qc(e, t, n, r, s) {
    return s !== void 0 && (e = Ai(e, s, r)), Ai(e, n, r) + t
}

function Yl(e, t = 0, n = 1, r, s) {
    e.min = qc(e.min, t, n, r, s), e.max = qc(e.max, t, n, r, s)
}

function qh(e, {
    x: t,
    y: n
}) {
    Yl(e.x, t.translate, t.scale, t.originPoint), Yl(e.y, n.translate, n.scale, n.originPoint)
}

function Ov(e, t, n, r = !1) {
    const s = n.length;
    if (!s) return;
    t.x = t.y = 1;
    let i, o;
    for (let a = 0; a < s; a++) {
        i = n[a], o = i.projectionDelta;
        const u = i.instance;
        u && u.style && u.style.display === "contents" || (r && i.options.layoutScroll && i.scroll && i !== i.root && $n(e, {
            x: -i.scroll.offset.x,
            y: -i.scroll.offset.y
        }), o && (t.x *= o.x.scale, t.y *= o.y.scale, qh(e, o)), r && rn(i.latestValues) && $n(e, i.latestValues))
    }
    t.x = ed(t.x), t.y = ed(t.y)
}

function ed(e) {
    return Number.isInteger(e) || e > 1.0000000000001 || e < .999999999999 ? e : 1
}

function Tt(e, t) {
    e.min = e.min + t, e.max = e.max + t
}

function td(e, t, [n, r, s]) {
    const i = t[s] !== void 0 ? t[s] : .5,
        o = Q(e.min, e.max, i);
    Yl(e, t[n], t[r], o, t.scale)
}
const zv = ["x", "scaleX", "originX"],
    Bv = ["y", "scaleY", "originY"];

function $n(e, t) {
    td(e.x, t, zv), td(e.y, t, Bv)
}

function ep(e, t) {
    return Zh(Iv(e.getBoundingClientRect(), t))
}

function Uv(e, t, n) {
    const r = ep(e, n),
        {
            scroll: s
        } = t;
    return s && (Tt(r.x, s.offset.x), Tt(r.y, s.offset.y)), r
}
const tp = ({
        current: e
    }) => e ? e.ownerDocument.defaultView : null,
    $v = new WeakMap;
class Hv {
    constructor(t) {
        this.openGlobalLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
            x: 0,
            y: 0
        }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = se(), this.visualElement = t
    }
    start(t, {
        snapToCursor: n = !1
    } = {}) {
        const {
            presenceContext: r
        } = this.visualElement;
        if (r && r.isPresent === !1) return;
        const s = d => {
                const {
                    dragSnapToOrigin: f
                } = this.getProps();
                f ? this.pauseAnimation() : this.stopAnimation(), n && this.snapToCursor(ro(d, "page").point)
            },
            i = (d, f) => {
                const {
                    drag: m,
                    dragPropagation: x,
                    onDragStart: y
                } = this.getProps();
                if (m && !x && (this.openGlobalLock && this.openGlobalLock(), this.openGlobalLock = hh(m), !this.openGlobalLock)) return;
                this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), ze(j => {
                    let g = this.getAxisMotionValue(j).get() || 0;
                    if (lt.test(g)) {
                        const {
                            projection: h
                        } = this.visualElement;
                        if (h && h.layout) {
                            const p = h.layout.layoutBox[j];
                            p && (g = Ve(p) * (parseFloat(g) / 100))
                        }
                    }
                    this.originPoint[j] = g
                }), y && U.update(() => y(d, f), !1, !0);
                const {
                    animationState: v
                } = this.visualElement;
                v && v.setActive("whileDrag", !0)
            },
            o = (d, f) => {
                const {
                    dragPropagation: m,
                    dragDirectionLock: x,
                    onDirectionLock: y,
                    onDrag: v
                } = this.getProps();
                if (!m && !this.openGlobalLock) return;
                const {
                    offset: j
                } = f;
                if (x && this.currentDirection === null) {
                    this.currentDirection = Wv(j), this.currentDirection !== null && y && y(this.currentDirection);
                    return
                }
                this.updateAxis("x", f.point, j), this.updateAxis("y", f.point, j), this.visualElement.render(), v && v(d, f)
            },
            a = (d, f) => this.stop(d, f),
            u = () => ze(d => {
                var f;
                return this.getAnimationState(d) === "paused" && ((f = this.getAxisMotionValue(d).animation) === null || f === void 0 ? void 0 : f.play())
            }),
            {
                dragSnapToOrigin: c
            } = this.getProps();
        this.panSession = new Qh(t, {
            onSessionStart: s,
            onStart: i,
            onMove: o,
            onSessionEnd: a,
            resumeAnimation: u
        }, {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            contextWindow: tp(this.visualElement)
        })
    }
    stop(t, n) {
        const r = this.isDragging;
        if (this.cancel(), !r) return;
        const {
            velocity: s
        } = n;
        this.startAnimation(s);
        const {
            onDragEnd: i
        } = this.getProps();
        i && U.update(() => i(t, n))
    }
    cancel() {
        this.isDragging = !1;
        const {
            projection: t,
            animationState: n
        } = this.visualElement;
        t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
        const {
            dragPropagation: r
        } = this.getProps();
        !r && this.openGlobalLock && (this.openGlobalLock(), this.openGlobalLock = null), n && n.setActive("whileDrag", !1)
    }
    updateAxis(t, n, r) {
        const {
            drag: s
        } = this.getProps();
        if (!r || !_s(t, s, this.currentDirection)) return;
        const i = this.getAxisMotionValue(t);
        let o = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (o = Mv(o, this.constraints[t], this.elastic[t])), i.set(o)
    }
    resolveConstraints() {
        var t;
        const {
            dragConstraints: n,
            dragElastic: r
        } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (t = this.visualElement.projection) === null || t === void 0 ? void 0 : t.layout, i = this.constraints;
        n && zn(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && s ? this.constraints = Lv(s.layoutBox, n) : this.constraints = !1, this.elastic = _v(r), i !== this.constraints && s && this.constraints && !this.hasMutatedConstraints && ze(o => {
            this.getAxisMotionValue(o) && (this.constraints[o] = Vv(s.layoutBox[o], this.constraints[o]))
        })
    }
    resolveRefConstraints() {
        const {
            dragConstraints: t,
            onMeasureDragConstraints: n
        } = this.getProps();
        if (!t || !zn(t)) return !1;
        const r = t.current,
            {
                projection: s
            } = this.visualElement;
        if (!s || !s.layout) return !1;
        const i = Uv(r, s.root, this.visualElement.getTransformPagePoint());
        let o = Dv(s.layout.layoutBox, i);
        if (n) {
            const a = n(Fv(o));
            this.hasMutatedConstraints = !!a, a && (o = Zh(a))
        }
        return o
    }
    startAnimation(t) {
        const {
            drag: n,
            dragMomentum: r,
            dragElastic: s,
            dragTransition: i,
            dragSnapToOrigin: o,
            onDragTransitionEnd: a
        } = this.getProps(), u = this.constraints || {}, c = ze(d => {
            if (!_s(d, n, this.currentDirection)) return;
            let f = u && u[d] || {};
            o && (f = {
                min: 0,
                max: 0
            });
            const m = s ? 200 : 1e6,
                x = s ? 40 : 1e7,
                y = {
                    type: "inertia",
                    velocity: r ? t[d] : 0,
                    bounceStiffness: m,
                    bounceDamping: x,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...i,
                    ...f
                };
            return this.startAxisValueAnimation(d, y)
        });
        return Promise.all(c).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return r.start(cu(t, r, 0, n))
    }
    stopAnimation() {
        ze(t => this.getAxisMotionValue(t).stop())
    }
    pauseAnimation() {
        ze(t => {
            var n;
            return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.pause()
        })
    }
    getAnimationState(t) {
        var n;
        return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.state
    }
    getAxisMotionValue(t) {
        const n = "_drag" + t.toUpperCase(),
            r = this.visualElement.getProps(),
            s = r[n];
        return s || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        ze(n => {
            const {
                drag: r
            } = this.getProps();
            if (!_s(n, r, this.currentDirection)) return;
            const {
                projection: s
            } = this.visualElement, i = this.getAxisMotionValue(n);
            if (s && s.layout) {
                const {
                    min: o,
                    max: a
                } = s.layout.layoutBox[n];
                i.set(t[n] - Q(o, a, .5))
            }
        })
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        const {
            drag: t,
            dragConstraints: n
        } = this.getProps(), {
            projection: r
        } = this.visualElement;
        if (!zn(n) || !r || !this.constraints) return;
        this.stopAnimation();
        const s = {
            x: 0,
            y: 0
        };
        ze(o => {
            const a = this.getAxisMotionValue(o);
            if (a) {
                const u = a.get();
                s[o] = Rv({
                    min: u,
                    max: u
                }, this.constraints[o])
            }
        });
        const {
            transformTemplate: i
        } = this.visualElement.getProps();
        this.visualElement.current.style.transform = i ? i({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.resolveConstraints(), ze(o => {
            if (!_s(o, t, null)) return;
            const a = this.getAxisMotionValue(o),
                {
                    min: u,
                    max: c
                } = this.constraints[o];
            a.set(Q(u, c, s[o]))
        })
    }
    addListeners() {
        if (!this.visualElement.current) return;
        $v.set(this.visualElement, this);
        const t = this.visualElement.current,
            n = ht(t, "pointerdown", u => {
                const {
                    drag: c,
                    dragListener: d = !0
                } = this.getProps();
                c && d && this.start(u)
            }),
            r = () => {
                const {
                    dragConstraints: u
                } = this.getProps();
                zn(u) && (this.constraints = this.resolveRefConstraints())
            },
            {
                projection: s
            } = this.visualElement,
            i = s.addEventListener("measure", r);
        s && !s.layout && (s.root && s.root.updateScroll(), s.updateLayout()), r();
        const o = ft(window, "resize", () => this.scalePositionWithinConstraints()),
            a = s.addEventListener("didUpdate", ({
                delta: u,
                hasLayoutChanged: c
            }) => {
                this.isDragging && c && (ze(d => {
                    const f = this.getAxisMotionValue(d);
                    f && (this.originPoint[d] += u[d].translate, f.set(f.get() + u[d].translate))
                }), this.visualElement.render())
            });
        return () => {
            o(), n(), i(), a && a()
        }
    }
    getProps() {
        const t = this.visualElement.getProps(),
            {
                drag: n = !1,
                dragDirectionLock: r = !1,
                dragPropagation: s = !1,
                dragConstraints: i = !1,
                dragElastic: o = Gl,
                dragMomentum: a = !0
            } = t;
        return { ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: s,
            dragConstraints: i,
            dragElastic: o,
            dragMomentum: a
        }
    }
}

function _s(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}

function Wv(e, t = 10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n
}
class Gv extends Xt {
    constructor(t) {
        super(t), this.removeGroupControls = ne, this.removeListeners = ne, this.controls = new Hv(t)
    }
    mount() {
        const {
            dragControls: t
        } = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ne
    }
    unmount() {
        this.removeGroupControls(), this.removeListeners()
    }
}
const nd = e => (t, n) => {
    e && U.update(() => e(t, n))
};
class Kv extends Xt {
    constructor() {
        super(...arguments), this.removePointerDownListener = ne
    }
    onPointerDown(t) {
        this.session = new Qh(t, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: tp(this.node)
        })
    }
    createPanHandlers() {
        const {
            onPanSessionStart: t,
            onPanStart: n,
            onPan: r,
            onPanEnd: s
        } = this.node.getProps();
        return {
            onSessionStart: nd(t),
            onStart: nd(n),
            onMove: r,
            onEnd: (i, o) => {
                delete this.session, s && U.update(() => s(i, o))
            }
        }
    }
    mount() {
        this.removePointerDownListener = ht(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(), this.session && this.session.end()
    }
}

function Yv() {
    const e = N.useContext(Ji);
    if (e === null) return [!0, null];
    const {
        isPresent: t,
        onExitComplete: n,
        register: r
    } = e, s = N.useId();
    return N.useEffect(() => r(s), []), !t && n ? [!1, () => n && n(s)] : [!0]
}
const Xs = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};

function rd(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const vr = {
        correct: (e, t) => {
            if (!t.target) return e;
            if (typeof e == "string")
                if (L.test(e)) e = parseFloat(e);
                else return e;
            const n = rd(e, t.target.x),
                r = rd(e, t.target.y);
            return `${n}% ${r}%`
        }
    },
    Qv = {
        correct: (e, {
            treeScale: t,
            projectionDelta: n
        }) => {
            const r = e,
                s = Wt.parse(e);
            if (s.length > 5) return r;
            const i = Wt.createTransformer(e),
                o = typeof s[0] != "number" ? 1 : 0,
                a = n.x.scale * t.x,
                u = n.y.scale * t.y;
            s[0 + o] /= a, s[1 + o] /= u;
            const c = Q(a, u, .5);
            return typeof s[2 + o] == "number" && (s[2 + o] /= c), typeof s[3 + o] == "number" && (s[3 + o] /= c), i(s)
        }
    };
class Xv extends Ud.Component {
    componentDidMount() {
        const {
            visualElement: t,
            layoutGroup: n,
            switchLayoutGroup: r,
            layoutId: s
        } = this.props, {
            projection: i
        } = t;
        sx(Zv), i && (n.group && n.group.add(i), r && r.register && s && r.register(i), i.root.didUpdate(), i.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }), i.setOptions({ ...i.options,
            onExitComplete: () => this.safeToRemove()
        })), Xs.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {
            layoutDependency: n,
            visualElement: r,
            drag: s,
            isPresent: i
        } = this.props, o = r.projection;
        return o && (o.isPresent = i, s || t.layoutDependency !== n || n === void 0 ? o.willUpdate() : this.safeToRemove(), t.isPresent !== i && (i ? o.promote() : o.relegate() || U.postRender(() => {
            const a = o.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }))), null
    }
    componentDidUpdate() {
        const {
            projection: t
        } = this.props.visualElement;
        t && (t.root.didUpdate(), queueMicrotask(() => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }))
    }
    componentWillUnmount() {
        const {
            visualElement: t,
            layoutGroup: n,
            switchLayoutGroup: r
        } = this.props, {
            projection: s
        } = t;
        s && (s.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(s), r && r.deregister && r.deregister(s))
    }
    safeToRemove() {
        const {
            safeToRemove: t
        } = this.props;
        t && t()
    }
    render() {
        return null
    }
}

function np(e) {
    const [t, n] = Yv(), r = N.useContext(Za);
    return Ud.createElement(Xv, { ...e,
        layoutGroup: r,
        switchLayoutGroup: N.useContext(Zm),
        isPresent: t,
        safeToRemove: n
    })
}
const Zv = {
        borderRadius: { ...vr,
            applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
        },
        borderTopLeftRadius: vr,
        borderTopRightRadius: vr,
        borderBottomLeftRadius: vr,
        borderBottomRightRadius: vr,
        boxShadow: Qv
    },
    rp = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
    Jv = rp.length,
    sd = e => typeof e == "string" ? parseFloat(e) : e,
    id = e => typeof e == "number" || L.test(e);

function qv(e, t, n, r, s, i) {
    s ? (e.opacity = Q(0, n.opacity !== void 0 ? n.opacity : 1, e1(r)), e.opacityExit = Q(t.opacity !== void 0 ? t.opacity : 1, 0, t1(r))) : i && (e.opacity = Q(t.opacity !== void 0 ? t.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, r));
    for (let o = 0; o < Jv; o++) {
        const a = `border${rp[o]}Radius`;
        let u = od(t, a),
            c = od(n, a);
        if (u === void 0 && c === void 0) continue;
        u || (u = 0), c || (c = 0), u === 0 || c === 0 || id(u) === id(c) ? (e[a] = Math.max(Q(sd(u), sd(c), r), 0), (lt.test(c) || lt.test(u)) && (e[a] += "%")) : e[a] = c
    }(t.rotate || n.rotate) && (e.rotate = Q(t.rotate || 0, n.rotate || 0, r))
}

function od(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const e1 = sp(0, .5, Ph),
    t1 = sp(.5, .95, ne);

function sp(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(ss(e, t, r))
}

function ld(e, t) {
    e.min = t.min, e.max = t.max
}

function Oe(e, t) {
    ld(e.x, t.x), ld(e.y, t.y)
}

function ad(e, t, n, r, s) {
    return e -= t, e = Ai(e, 1 / n, r), s !== void 0 && (e = Ai(e, 1 / s, r)), e
}

function n1(e, t = 0, n = 1, r = .5, s, i = e, o = e) {
    if (lt.test(t) && (t = parseFloat(t), t = Q(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
    let a = Q(i.min, i.max, r);
    e === i && (a -= t), e.min = ad(e.min, t, n, a, s), e.max = ad(e.max, t, n, a, s)
}

function ud(e, t, [n, r, s], i, o) {
    n1(e, t[n], t[r], t[s], t.scale, i, o)
}
const r1 = ["x", "scaleX", "originX"],
    s1 = ["y", "scaleY", "originY"];

function cd(e, t, n, r) {
    ud(e.x, t, r1, n ? n.x : void 0, r ? r.x : void 0), ud(e.y, t, s1, n ? n.y : void 0, r ? r.y : void 0)
}

function dd(e) {
    return e.translate === 0 && e.scale === 1
}

function ip(e) {
    return dd(e.x) && dd(e.y)
}

function i1(e, t) {
    return e.x.min === t.x.min && e.x.max === t.x.max && e.y.min === t.y.min && e.y.max === t.y.max
}

function op(e, t) {
    return Math.round(e.x.min) === Math.round(t.x.min) && Math.round(e.x.max) === Math.round(t.x.max) && Math.round(e.y.min) === Math.round(t.y.min) && Math.round(e.y.max) === Math.round(t.y.max)
}

function fd(e) {
    return Ve(e.x) / Ve(e.y)
}
class o1 {
    constructor() {
        this.members = []
    }
    add(t) {
        du(this.members, t), t.scheduleRender()
    }
    remove(t) {
        if (fu(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        const n = this.members.findIndex(s => t === s);
        if (n === 0) return !1;
        let r;
        for (let s = n; s >= 0; s--) {
            const i = this.members[s];
            if (i.isPresent !== !1) {
                r = i;
                break
            }
        }
        return r ? (this.promote(r), !0) : !1
    }
    promote(t, n) {
        const r = this.lead;
        if (t !== r && (this.prevLead = r, this.lead = t, t.show(), r)) {
            r.instance && r.scheduleRender(), t.scheduleRender(), t.resumeFrom = r, n && (t.resumeFrom.preserveOpacity = !0), r.snapshot && (t.snapshot = r.snapshot, t.snapshot.latestValues = r.animationValues || r.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
            const {
                crossfade: s
            } = t.options;
            s === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            const {
                options: n,
                resumingFrom: r
            } = t;
            n.onExitComplete && n.onExitComplete(), r && r.options.onExitComplete && r.options.onExitComplete()
        })
    }
    scheduleRender() {
        this.members.forEach(t => {
            t.instance && t.scheduleRender(!1)
        })
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}

function md(e, t, n) {
    let r = "";
    const s = e.x.translate / t.x,
        i = e.y.translate / t.y;
    if ((s || i) && (r = `translate3d(${s}px, ${i}px, 0) `), (t.x !== 1 || t.y !== 1) && (r += `scale(${1/t.x}, ${1/t.y}) `), n) {
        const {
            rotate: u,
            rotateX: c,
            rotateY: d
        } = n;
        u && (r += `rotate(${u}deg) `), c && (r += `rotateX(${c}deg) `), d && (r += `rotateY(${d}deg) `)
    }
    const o = e.x.scale * t.x,
        a = e.y.scale * t.y;
    return (o !== 1 || a !== 1) && (r += `scale(${o}, ${a})`), r || "none"
}
const l1 = (e, t) => e.depth - t.depth;
class a1 {
    constructor() {
        this.children = [], this.isDirty = !1
    }
    add(t) {
        du(this.children, t), this.isDirty = !0
    }
    remove(t) {
        fu(this.children, t), this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(l1), this.isDirty = !1, this.children.forEach(t)
    }
}

function u1(e, t) {
    const n = performance.now(),
        r = ({
            timestamp: s
        }) => {
            const i = s - n;
            i >= t && (St(r), e(i - t))
        };
    return U.read(r, !0), () => St(r)
}

function c1(e) {
    window.MotionDebug && window.MotionDebug.record(e)
}

function d1(e) {
    return e instanceof SVGElement && e.tagName !== "svg"
}

function f1(e, t, n) {
    const r = be(e) ? e : rr(e);
    return r.start(cu("", r, t, n)), r.animation
}
const hd = ["", "X", "Y", "Z"],
    m1 = {
        visibility: "hidden"
    },
    pd = 1e3;
let h1 = 0;
const sn = {
    type: "projectionFrame",
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0
};

function lp({
    attachResizeListener: e,
    defaultParent: t,
    measureScroll: n,
    checkIsScrollRoot: r,
    resetTransform: s
}) {
    return class {
        constructor(o = {}, a = t == null ? void 0 : t()) {
            this.id = h1++, this.animationId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.treeScale = {
                x: 1,
                y: 1
            }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.updateScheduled = !1, this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
            }, this.updateProjection = () => {
                this.projectionUpdateScheduled = !1, sn.totalNodes = sn.resolvedTargetDeltas = sn.recalculatedProjection = 0, this.nodes.forEach(x1), this.nodes.forEach(N1), this.nodes.forEach(j1), this.nodes.forEach(y1), c1(sn)
            }, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = o, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
            for (let u = 0; u < this.path.length; u++) this.path[u].shouldResetTransform = !0;
            this.root === this && (this.nodes = new a1)
        }
        addEventListener(o, a) {
            return this.eventHandlers.has(o) || this.eventHandlers.set(o, new mu), this.eventHandlers.get(o).add(a)
        }
        notifyListeners(o, ...a) {
            const u = this.eventHandlers.get(o);
            u && u.notify(...a)
        }
        hasListeners(o) {
            return this.eventHandlers.has(o)
        }
        mount(o, a = this.root.hasTreeAnimated) {
            if (this.instance) return;
            this.isSVG = d1(o), this.instance = o;
            const {
                layoutId: u,
                layout: c,
                visualElement: d
            } = this.options;
            if (d && !d.current && d.mount(o), this.root.nodes.add(this), this.parent && this.parent.children.add(this), a && (c || u) && (this.isLayoutDirty = !0), e) {
                let f;
                const m = () => this.root.updateBlockedByResize = !1;
                e(o, () => {
                    this.root.updateBlockedByResize = !0, f && f(), f = u1(m, 250), Xs.hasAnimatedSinceResize && (Xs.hasAnimatedSinceResize = !1, this.nodes.forEach(xd))
                })
            }
            u && this.root.registerSharedNode(u, this), this.options.animate !== !1 && d && (u || c) && this.addEventListener("didUpdate", ({
                delta: f,
                hasLayoutChanged: m,
                hasRelativeTargetChanged: x,
                layout: y
            }) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0, this.relativeTarget = void 0;
                    return
                }
                const v = this.options.transition || d.getDefaultTransition() || E1,
                    {
                        onLayoutAnimationStart: j,
                        onLayoutAnimationComplete: g
                    } = d.getProps(),
                    h = !this.targetLayout || !op(this.targetLayout, y) || x,
                    p = !m && x;
                if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || p || m && (h || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(f, p);
                    const w = { ...uu(v, "layout"),
                        onPlay: j,
                        onComplete: g
                    };
                    (d.shouldReduceMotion || this.options.layoutRoot) && (w.delay = 0, w.type = !1), this.startAnimation(w)
                } else m || xd(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = y
            })
        }
        unmount() {
            this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
            const o = this.getStack();
            o && o.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, St(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(k1), this.animationId++)
        }
        getTransformTemplate() {
            const {
                visualElement: o
            } = this.options;
            return o && o.getProps().transformTemplate
        }
        willUpdate(o = !0) {
            if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (!this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
            this.isLayoutDirty = !0;
            for (let d = 0; d < this.path.length; d++) {
                const f = this.path[d];
                f.shouldResetTransform = !0, f.updateScroll("snapshot"), f.options.layoutRoot && f.willUpdate(!1)
            }
            const {
                layoutId: a,
                layout: u
            } = this.options;
            if (a === void 0 && !u) return;
            const c = this.getTransformTemplate();
            this.prevTransformTemplateValue = c ? c(this.latestValues, "") : void 0, this.updateSnapshot(), o && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(gd);
                return
            }
            this.isUpdating || this.nodes.forEach(w1), this.isUpdating = !1, this.nodes.forEach(S1), this.nodes.forEach(p1), this.nodes.forEach(g1), this.clearAllSnapshots();
            const a = performance.now();
            ge.delta = Ht(0, 1e3 / 60, a - ge.timestamp), ge.timestamp = a, ge.isProcessing = !0, Do.update.process(ge), Do.preRender.process(ge), Do.render.process(ge), ge.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0, queueMicrotask(() => this.update()))
        }
        clearAllSnapshots() {
            this.nodes.forEach(v1), this.sharedNodes.forEach(C1)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, U.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            U.postRender(() => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            })
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure())
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let u = 0; u < this.path.length; u++) this.path[u].updateScroll();
            const o = this.layout;
            this.layout = this.measure(!1), this.layoutCorrected = se(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
            const {
                visualElement: a
            } = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0)
        }
        updateScroll(o = "measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (a = !1), a && (this.scroll = {
                animationId: this.root.animationId,
                phase: o,
                isRoot: r(this.instance),
                offset: n(this.instance)
            })
        }
        resetTransform() {
            if (!s) return;
            const o = this.isLayoutDirty || this.shouldResetTransform,
                a = this.projectionDelta && !ip(this.projectionDelta),
                u = this.getTransformTemplate(),
                c = u ? u(this.latestValues, "") : void 0,
                d = c !== this.prevTransformTemplateValue;
            o && (a || rn(this.latestValues) || d) && (s(this.instance, c), this.shouldResetTransform = !1, this.scheduleRender())
        }
        measure(o = !0) {
            const a = this.measurePageBox();
            let u = this.removeElementScroll(a);
            return o && (u = this.removeTransform(u)), b1(u), {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: u,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            const {
                visualElement: o
            } = this.options;
            if (!o) return se();
            const a = o.measureViewportBox(),
                {
                    scroll: u
                } = this.root;
            return u && (Tt(a.x, u.offset.x), Tt(a.y, u.offset.y)), a
        }
        removeElementScroll(o) {
            const a = se();
            Oe(a, o);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u],
                    {
                        scroll: d,
                        options: f
                    } = c;
                if (c !== this.root && d && f.layoutScroll) {
                    if (d.isRoot) {
                        Oe(a, o);
                        const {
                            scroll: m
                        } = this.root;
                        m && (Tt(a.x, -m.offset.x), Tt(a.y, -m.offset.y))
                    }
                    Tt(a.x, d.offset.x), Tt(a.y, d.offset.y)
                }
            }
            return a
        }
        applyTransform(o, a = !1) {
            const u = se();
            Oe(u, o);
            for (let c = 0; c < this.path.length; c++) {
                const d = this.path[c];
                !a && d.options.layoutScroll && d.scroll && d !== d.root && $n(u, {
                    x: -d.scroll.offset.x,
                    y: -d.scroll.offset.y
                }), rn(d.latestValues) && $n(u, d.latestValues)
            }
            return rn(this.latestValues) && $n(u, this.latestValues), u
        }
        removeTransform(o) {
            const a = se();
            Oe(a, o);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                if (!c.instance || !rn(c.latestValues)) continue;
                Kl(c.latestValues) && c.updateSnapshot();
                const d = se(),
                    f = c.measurePageBox();
                Oe(d, f), cd(a, c.latestValues, c.snapshot ? c.snapshot.layoutBox : void 0, d)
            }
            return rn(this.latestValues) && cd(a, this.latestValues), a
        }
        setTargetDelta(o) {
            this.targetDelta = o, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
        }
        setOptions(o) {
            this.options = { ...this.options,
                ...o,
                crossfade: o.crossfade !== void 0 ? o.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ge.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(o = !1) {
            var a;
            const u = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = u.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = u.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = u.isSharedProjectionDirty);
            const c = !!this.resumingFrom || this !== u;
            if (!(o || c && this.isSharedProjectionDirty || this.isProjectionDirty || !((a = this.parent) === null || a === void 0) && a.isProjectionDirty || this.attemptToResolveRelativeTarget)) return;
            const {
                layout: f,
                layoutId: m
            } = this.options;
            if (!(!this.layout || !(f || m))) {
                if (this.resolvedRelativeTargetAt = ge.timestamp, !this.targetDelta && !this.relativeTarget) {
                    const x = this.getClosestProjectingParent();
                    x && x.layout && this.animationProgress !== 1 ? (this.relativeParent = x, this.forceRelativeParentToResolveTarget(), this.relativeTarget = se(), this.relativeTargetOrigin = se(), Fr(this.relativeTargetOrigin, this.layout.layoutBox, x.layout.layoutBox), Oe(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta)) {
                    if (this.target || (this.target = se(), this.targetWithTransforms = se()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Av(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Oe(this.target, this.layout.layoutBox), qh(this.target, this.targetDelta)) : Oe(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
                        this.attemptToResolveRelativeTarget = !1;
                        const x = this.getClosestProjectingParent();
                        x && !!x.resumingFrom == !!this.resumingFrom && !x.options.layoutScroll && x.target && this.animationProgress !== 1 ? (this.relativeParent = x, this.forceRelativeParentToResolveTarget(), this.relativeTarget = se(), this.relativeTargetOrigin = se(), Fr(this.relativeTargetOrigin, this.target, x.target), Oe(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                    }
                    sn.resolvedTargetDeltas++
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Kl(this.parent.latestValues) || Jh(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        calcProjection() {
            var o;
            const a = this.getLead(),
                u = !!this.resumingFrom || this !== a;
            let c = !0;
            if ((this.isProjectionDirty || !((o = this.parent) === null || o === void 0) && o.isProjectionDirty) && (c = !1), u && (this.isSharedProjectionDirty || this.isTransformDirty) && (c = !1), this.resolvedRelativeTargetAt === ge.timestamp && (c = !1), c) return;
            const {
                layout: d,
                layoutId: f
            } = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(d || f)) return;
            Oe(this.layoutCorrected, this.layout.layoutBox);
            const m = this.treeScale.x,
                x = this.treeScale.y;
            Ov(this.layoutCorrected, this.treeScale, this.path, u), a.layout && !a.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (a.target = a.layout.layoutBox);
            const {
                target: y
            } = a;
            if (!y) {
                this.projectionTransform && (this.projectionDelta = Un(), this.projectionTransform = "none", this.scheduleRender());
                return
            }
            this.projectionDelta || (this.projectionDelta = Un(), this.projectionDeltaWithTransform = Un());
            const v = this.projectionTransform;
            _r(this.projectionDelta, this.layoutCorrected, y, this.latestValues), this.projectionTransform = md(this.projectionDelta, this.treeScale), (this.projectionTransform !== v || this.treeScale.x !== m || this.treeScale.y !== x) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", y)), sn.recalculatedProjection++
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(o = !0) {
            if (this.options.scheduleRender && this.options.scheduleRender(), o) {
                const a = this.getStack();
                a && a.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        setAnimationOrigin(o, a = !1) {
            const u = this.snapshot,
                c = u ? u.latestValues : {},
                d = { ...this.latestValues
                },
                f = Un();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
            const m = se(),
                x = u ? u.source : void 0,
                y = this.layout ? this.layout.source : void 0,
                v = x !== y,
                j = this.getStack(),
                g = !j || j.members.length <= 1,
                h = !!(v && !g && this.options.crossfade === !0 && !this.path.some(T1));
            this.animationProgress = 0;
            let p;
            this.mixTargetDelta = w => {
                const S = w / 1e3;
                yd(f.x, o.x, S), yd(f.y, o.y, S), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Fr(m, this.layout.layoutBox, this.relativeParent.layout.layoutBox), P1(this.relativeTarget, this.relativeTargetOrigin, m, S), p && i1(this.relativeTarget, p) && (this.isProjectionDirty = !1), p || (p = se()), Oe(p, this.relativeTarget)), v && (this.animationValues = d, qv(d, c, this.latestValues, S, h, g)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = S
            }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(o) {
            this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && (St(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = U.update(() => {
                Xs.hasAnimatedSinceResize = !0, this.currentAnimation = f1(0, pd, { ...o,
                    onUpdate: a => {
                        this.mixTargetDelta(a), o.onUpdate && o.onUpdate(a)
                    },
                    onComplete: () => {
                        o.onComplete && o.onComplete(), this.completeAnimation()
                    }
                }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
            })
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
            const o = this.getStack();
            o && o.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(pd), this.currentAnimation.stop()), this.completeAnimation()
        }
        applyTransformsToTarget() {
            const o = this.getLead();
            let {
                targetWithTransforms: a,
                target: u,
                layout: c,
                latestValues: d
            } = o;
            if (!(!a || !u || !c)) {
                if (this !== o && this.layout && c && ap(this.options.animationType, this.layout.layoutBox, c.layoutBox)) {
                    u = this.target || se();
                    const f = Ve(this.layout.layoutBox.x);
                    u.x.min = o.target.x.min, u.x.max = u.x.min + f;
                    const m = Ve(this.layout.layoutBox.y);
                    u.y.min = o.target.y.min, u.y.max = u.y.min + m
                }
                Oe(a, u), $n(a, d), _r(this.projectionDeltaWithTransform, this.layoutCorrected, a, d)
            }
        }
        registerSharedNode(o, a) {
            this.sharedNodes.has(o) || this.sharedNodes.set(o, new o1), this.sharedNodes.get(o).add(a);
            const c = a.options.initialPromotionConfig;
            a.promote({
                transition: c ? c.transition : void 0,
                preserveFollowOpacity: c && c.shouldPreserveFollowOpacity ? c.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const o = this.getStack();
            return o ? o.lead === this : !0
        }
        getLead() {
            var o;
            const {
                layoutId: a
            } = this.options;
            return a ? ((o = this.getStack()) === null || o === void 0 ? void 0 : o.lead) || this : this
        }
        getPrevLead() {
            var o;
            const {
                layoutId: a
            } = this.options;
            return a ? (o = this.getStack()) === null || o === void 0 ? void 0 : o.prevLead : void 0
        }
        getStack() {
            const {
                layoutId: o
            } = this.options;
            if (o) return this.root.sharedNodes.get(o)
        }
        promote({
            needsReset: o,
            transition: a,
            preserveFollowOpacity: u
        } = {}) {
            const c = this.getStack();
            c && c.promote(this, u), o && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const o = this.getStack();
            return o ? o.relegate(this) : !1
        }
        resetRotation() {
            const {
                visualElement: o
            } = this.options;
            if (!o) return;
            let a = !1;
            const {
                latestValues: u
            } = o;
            if ((u.rotate || u.rotateX || u.rotateY || u.rotateZ) && (a = !0), !a) return;
            const c = {};
            for (let d = 0; d < hd.length; d++) {
                const f = "rotate" + hd[d];
                u[f] && (c[f] = u[f], o.setStaticValue(f, 0))
            }
            o.render();
            for (const d in c) o.setStaticValue(d, c[d]);
            o.scheduleRender()
        }
        getProjectionStyles(o) {
            var a, u;
            if (!this.instance || this.isSVG) return;
            if (!this.isVisible) return m1;
            const c = {
                    visibility: ""
                },
                d = this.getTransformTemplate();
            if (this.needsReset) return this.needsReset = !1, c.opacity = "", c.pointerEvents = Qs(o == null ? void 0 : o.pointerEvents) || "", c.transform = d ? d(this.latestValues, "") : "none", c;
            const f = this.getLead();
            if (!this.projectionDelta || !this.layout || !f.target) {
                const v = {};
                return this.options.layoutId && (v.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, v.pointerEvents = Qs(o == null ? void 0 : o.pointerEvents) || ""), this.hasProjected && !rn(this.latestValues) && (v.transform = d ? d({}, "") : "none", this.hasProjected = !1), v
            }
            const m = f.animationValues || f.latestValues;
            this.applyTransformsToTarget(), c.transform = md(this.projectionDeltaWithTransform, this.treeScale, m), d && (c.transform = d(m, c.transform));
            const {
                x,
                y
            } = this.projectionDelta;
            c.transformOrigin = `${x.origin*100}% ${y.origin*100}% 0`, f.animationValues ? c.opacity = f === this ? (u = (a = m.opacity) !== null && a !== void 0 ? a : this.latestValues.opacity) !== null && u !== void 0 ? u : 1 : this.preserveOpacity ? this.latestValues.opacity : m.opacityExit : c.opacity = f === this ? m.opacity !== void 0 ? m.opacity : "" : m.opacityExit !== void 0 ? m.opacityExit : 0;
            for (const v in Ni) {
                if (m[v] === void 0) continue;
                const {
                    correct: j,
                    applyTo: g
                } = Ni[v], h = c.transform === "none" ? m[v] : j(m[v], f);
                if (g) {
                    const p = g.length;
                    for (let w = 0; w < p; w++) c[g[w]] = h
                } else c[v] = h
            }
            return this.options.layoutId && (c.pointerEvents = f === this ? Qs(o == null ? void 0 : o.pointerEvents) || "" : "none"), c
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(o => {
                var a;
                return (a = o.currentAnimation) === null || a === void 0 ? void 0 : a.stop()
            }), this.root.nodes.forEach(gd), this.root.sharedNodes.clear()
        }
    }
}

function p1(e) {
    e.updateLayout()
}

function g1(e) {
    var t;
    const n = ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
        const {
            layoutBox: r,
            measuredBox: s
        } = e.layout, {
            animationType: i
        } = e.options, o = n.source !== e.layout.source;
        i === "size" ? ze(f => {
            const m = o ? n.measuredBox[f] : n.layoutBox[f],
                x = Ve(m);
            m.min = r[f].min, m.max = m.min + x
        }) : ap(i, n.layoutBox, r) && ze(f => {
            const m = o ? n.measuredBox[f] : n.layoutBox[f],
                x = Ve(r[f]);
            m.max = m.min + x, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[f].max = e.relativeTarget[f].min + x)
        });
        const a = Un();
        _r(a, r, n.layoutBox);
        const u = Un();
        o ? _r(u, e.applyTransform(s, !0), n.measuredBox) : _r(u, r, n.layoutBox);
        const c = !ip(a);
        let d = !1;
        if (!e.resumeFrom) {
            const f = e.getClosestProjectingParent();
            if (f && !f.resumeFrom) {
                const {
                    snapshot: m,
                    layout: x
                } = f;
                if (m && x) {
                    const y = se();
                    Fr(y, n.layoutBox, m.layoutBox);
                    const v = se();
                    Fr(v, r, x.layoutBox), op(y, v) || (d = !0), f.options.layoutRoot && (e.relativeTarget = v, e.relativeTargetOrigin = y, e.relativeParent = f)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: n,
            delta: u,
            layoutDelta: a,
            hasLayoutChanged: c,
            hasRelativeTargetChanged: d
        })
    } else if (e.isLead()) {
        const {
            onExitComplete: r
        } = e.options;
        r && r()
    }
    e.options.transition = void 0
}

function x1(e) {
    sn.totalNodes++, e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}

function y1(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}

function v1(e) {
    e.clearSnapshot()
}

function gd(e) {
    e.clearMeasurements()
}

function w1(e) {
    e.isLayoutDirty = !1
}

function S1(e) {
    const {
        visualElement: t
    } = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform()
}

function xd(e) {
    e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0
}

function N1(e) {
    e.resolveTargetDelta()
}

function j1(e) {
    e.calcProjection()
}

function k1(e) {
    e.resetRotation()
}

function C1(e) {
    e.removeLeadSnapshot()
}

function yd(e, t, n) {
    e.translate = Q(t.translate, 0, n), e.scale = Q(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint
}

function vd(e, t, n, r) {
    e.min = Q(t.min, n.min, r), e.max = Q(t.max, n.max, r)
}

function P1(e, t, n, r) {
    vd(e.x, t.x, n.x, r), vd(e.y, t.y, n.y, r)
}

function T1(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const E1 = {
        duration: .45,
        ease: [.4, 0, .1, 1]
    },
    wd = e => typeof navigator < "u" && navigator.userAgent.toLowerCase().includes(e),
    Sd = wd("applewebkit/") && !wd("chrome/") ? Math.round : ne;

function Nd(e) {
    e.min = Sd(e.min), e.max = Sd(e.max)
}

function b1(e) {
    Nd(e.x), Nd(e.y)
}

function ap(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !Wl(fd(t), fd(n), .2)
}
const A1 = lp({
        attachResizeListener: (e, t) => ft(e, "resize", t),
        measureScroll: () => ({
            x: document.documentElement.scrollLeft || document.body.scrollLeft,
            y: document.documentElement.scrollTop || document.body.scrollTop
        }),
        checkIsScrollRoot: () => !0
    }),
    Ho = {
        current: void 0
    },
    up = lp({
        measureScroll: e => ({
            x: e.scrollLeft,
            y: e.scrollTop
        }),
        defaultParent: () => {
            if (!Ho.current) {
                const e = new A1({});
                e.mount(window), e.setOptions({
                    layoutScroll: !0
                }), Ho.current = e
            }
            return Ho.current
        },
        resetTransform: (e, t) => {
            e.style.transform = t !== void 0 ? t : "none"
        },
        checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
    }),
    M1 = {
        pan: {
            Feature: Kv
        },
        drag: {
            Feature: Gv,
            ProjectionNode: up,
            MeasureLayout: np
        }
    },
    L1 = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;

function D1(e) {
    const t = L1.exec(e);
    if (!t) return [, ];
    const [, n, r] = t;
    return [n, r]
}

function Ql(e, t, n = 1) {
    const [r, s] = D1(e);
    if (!r) return;
    const i = window.getComputedStyle(t).getPropertyValue(r);
    if (i) {
        const o = i.trim();
        return Wh(o) ? parseFloat(o) : o
    } else return Il(s) ? Ql(s, t, n + 1) : s
}

function R1(e, { ...t
}, n) {
    const r = e.current;
    if (!(r instanceof Element)) return {
        target: t,
        transitionEnd: n
    };
    n && (n = { ...n
    }), e.values.forEach(s => {
        const i = s.get();
        if (!Il(i)) return;
        const o = Ql(i, r);
        o && s.set(o)
    });
    for (const s in t) {
        const i = t[s];
        if (!Il(i)) continue;
        const o = Ql(i, r);
        o && (t[s] = o, n || (n = {}), n[s] === void 0 && (n[s] = i))
    }
    return {
        target: t,
        transitionEnd: n
    }
}
const V1 = new Set(["width", "height", "top", "left", "right", "bottom", "x", "y", "translateX", "translateY"]),
    cp = e => V1.has(e),
    _1 = e => Object.keys(e).some(cp),
    jd = e => e === Cn || e === L,
    kd = (e, t) => parseFloat(e.split(", ")[t]),
    Cd = (e, t) => (n, {
        transform: r
    }) => {
        if (r === "none" || !r) return 0;
        const s = r.match(/^matrix3d\((.+)\)$/);
        if (s) return kd(s[1], t); {
            const i = r.match(/^matrix\((.+)\)$/);
            return i ? kd(i[1], e) : 0
        }
    },
    F1 = new Set(["x", "y", "z"]),
    I1 = cs.filter(e => !F1.has(e));

function O1(e) {
    const t = [];
    return I1.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0))
    }), t.length && e.render(), t
}
const sr = {
    width: ({
        x: e
    }, {
        paddingLeft: t = "0",
        paddingRight: n = "0"
    }) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({
        y: e
    }, {
        paddingTop: t = "0",
        paddingBottom: n = "0"
    }) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {
        top: t
    }) => parseFloat(t),
    left: (e, {
        left: t
    }) => parseFloat(t),
    bottom: ({
        y: e
    }, {
        top: t
    }) => parseFloat(t) + (e.max - e.min),
    right: ({
        x: e
    }, {
        left: t
    }) => parseFloat(t) + (e.max - e.min),
    x: Cd(4, 13),
    y: Cd(5, 14)
};
sr.translateX = sr.x;
sr.translateY = sr.y;
const z1 = (e, t, n) => {
        const r = t.measureViewportBox(),
            s = t.current,
            i = getComputedStyle(s),
            {
                display: o
            } = i,
            a = {};
        o === "none" && t.setStaticValue("display", e.display || "block"), n.forEach(c => {
            a[c] = sr[c](r, i)
        }), t.render();
        const u = t.measureViewportBox();
        return n.forEach(c => {
            const d = t.getValue(c);
            d && d.jump(a[c]), e[c] = sr[c](u, i)
        }), e
    },
    B1 = (e, t, n = {}, r = {}) => {
        t = { ...t
        }, r = { ...r
        };
        const s = Object.keys(t).filter(cp);
        let i = [],
            o = !1;
        const a = [];
        if (s.forEach(u => {
                const c = e.getValue(u);
                if (!e.hasValue(u)) return;
                let d = n[u],
                    f = yr(d);
                const m = t[u];
                let x;
                if (ki(m)) {
                    const y = m.length,
                        v = m[0] === null ? 1 : 0;
                    d = m[v], f = yr(d);
                    for (let j = v; j < y && m[j] !== null; j++) x ? Ci(yr(m[j]) === x) : x = yr(m[j])
                } else x = yr(m);
                if (f !== x)
                    if (jd(f) && jd(x)) {
                        const y = c.get();
                        typeof y == "string" && c.set(parseFloat(y)), typeof m == "string" ? t[u] = parseFloat(m) : Array.isArray(m) && x === L && (t[u] = m.map(parseFloat))
                    } else f != null && f.transform && (x != null && x.transform) && (d === 0 || m === 0) ? d === 0 ? c.set(x.transform(d)) : t[u] = f.transform(m) : (o || (i = O1(e), o = !0), a.push(u), r[u] = r[u] !== void 0 ? r[u] : t[u], c.jump(m))
            }), a.length) {
            const u = a.indexOf("height") >= 0 ? window.pageYOffset : null,
                c = z1(t, e, a);
            return i.length && i.forEach(([d, f]) => {
                e.getValue(d).set(f)
            }), e.render(), qi && u !== null && window.scrollTo({
                top: u
            }), {
                target: c,
                transitionEnd: r
            }
        } else return {
            target: t,
            transitionEnd: r
        }
    };

function U1(e, t, n, r) {
    return _1(t) ? B1(e, t, n, r) : {
        target: t,
        transitionEnd: r
    }
}
const $1 = (e, t, n, r) => {
        const s = R1(e, t, r);
        return t = s.target, r = s.transitionEnd, U1(e, t, n, r)
    },
    Xl = {
        current: null
    },
    dp = {
        current: !1
    };

function H1() {
    if (dp.current = !0, !!qi)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)"),
                t = () => Xl.current = e.matches;
            e.addListener(t), t()
        } else Xl.current = !1
}

function W1(e, t, n) {
    const {
        willChange: r
    } = t;
    for (const s in t) {
        const i = t[s],
            o = n[s];
        if (be(i)) e.addValue(s, i), bi(r) && r.add(s);
        else if (be(o)) e.addValue(s, rr(i, {
            owner: e
        })), bi(r) && r.remove(s);
        else if (o !== i)
            if (e.hasValue(s)) {
                const a = e.getValue(s);
                !a.hasAnimated && a.set(i)
            } else {
                const a = e.getStaticValue(s);
                e.addValue(s, rr(a !== void 0 ? a : i, {
                    owner: e
                }))
            }
    }
    for (const s in n) t[s] === void 0 && e.removeValue(s);
    return t
}
const Pd = new WeakMap,
    fp = Object.keys(rs),
    G1 = fp.length,
    Td = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"],
    K1 = Xa.length;
class Y1 {
    constructor({
        parent: t,
        props: n,
        presenceContext: r,
        reducedMotionConfig: s,
        visualState: i
    }, o = {}) {
        this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
            this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }, this.scheduleRender = () => U.render(this.render, !1, !0);
        const {
            latestValues: a,
            renderState: u
        } = i;
        this.latestValues = a, this.baseTarget = { ...a
        }, this.initialValues = n.initial ? { ...a
        } : {}, this.renderState = u, this.parent = t, this.props = n, this.presenceContext = r, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = s, this.options = o, this.isControllingVariants = to(n), this.isVariantNode = Xm(n), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
        const {
            willChange: c,
            ...d
        } = this.scrapeMotionValuesFromProps(n, {});
        for (const f in d) {
            const m = d[f];
            a[f] !== void 0 && be(m) && (m.set(a[f], !1), bi(c) && c.add(f))
        }
    }
    scrapeMotionValuesFromProps(t, n) {
        return {}
    }
    mount(t) {
        this.current = t, Pd.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, r) => this.bindToMotionValue(r, n)), dp.current || H1(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : Xl.current, this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext)
    }
    unmount() {
        Pd.delete(this.current), this.projection && this.projection.unmount(), St(this.notifyUpdate), St(this.render), this.valueSubscriptions.forEach(t => t()), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
        for (const t in this.events) this.events[t].clear();
        for (const t in this.features) this.features[t].unmount();
        this.current = null
    }
    bindToMotionValue(t, n) {
        const r = kn.has(t),
            s = n.on("change", o => {
                this.latestValues[t] = o, this.props.onUpdate && U.update(this.notifyUpdate, !1, !0), r && this.projection && (this.projection.isTransformDirty = !0)
            }),
            i = n.on("renderRequest", this.scheduleRender);
        this.valueSubscriptions.set(t, () => {
            s(), i()
        })
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    loadFeatures({
        children: t,
        ...n
    }, r, s, i) {
        let o, a;
        for (let u = 0; u < G1; u++) {
            const c = fp[u],
                {
                    isEnabled: d,
                    Feature: f,
                    ProjectionNode: m,
                    MeasureLayout: x
                } = rs[c];
            m && (o = m), d(n) && (!this.features[c] && f && (this.features[c] = new f(this)), x && (a = x))
        }
        if ((this.type === "html" || this.type === "svg") && !this.projection && o) {
            this.projection = new o(this.latestValues, this.parent && this.parent.projection);
            const {
                layoutId: u,
                layout: c,
                drag: d,
                dragConstraints: f,
                layoutScroll: m,
                layoutRoot: x
            } = n;
            this.projection.setOptions({
                layoutId: u,
                layout: c,
                alwaysMeasureLayout: !!d || f && zn(f),
                visualElement: this,
                scheduleRender: () => this.scheduleRender(),
                animationType: typeof c == "string" ? c : "both",
                initialPromotionConfig: i,
                layoutScroll: m,
                layoutRoot: x
            })
        }
        return a
    }
    updateFeatures() {
        for (const t in this.features) {
            const n = this.features[t];
            n.isMounted ? n.update() : (n.mount(), n.isMounted = !0)
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.options, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : se()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    makeTargetAnimatable(t, n = !0) {
        return this.makeTargetAnimatableFromInstance(t, this.props, n)
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
        for (let r = 0; r < Td.length; r++) {
            const s = Td[r];
            this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](), delete this.propEventSubscriptions[s]);
            const i = t["on" + s];
            i && (this.propEventSubscriptions[s] = this.on(s, i))
        }
        this.prevMotionValues = W1(this, this.scrapeMotionValuesFromProps(t, this.prevProps), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    getVariantContext(t = !1) {
        if (t) return this.parent ? this.parent.getVariantContext() : void 0;
        if (!this.isControllingVariants) {
            const r = this.parent ? this.parent.getVariantContext() || {} : {};
            return this.props.initial !== void 0 && (r.initial = this.props.initial), r
        }
        const n = {};
        for (let r = 0; r < K1; r++) {
            const s = Xa[r],
                i = this.props[s];
            (ns(i) || i === !1) && (n[s] = i)
        }
        return n
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n) return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        n !== this.values.get(t) && (this.removeValue(t), this.bindToMotionValue(t, n)), this.values.set(t, n), this.latestValues[t] = n.get()
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t]) return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = rr(n, {
            owner: this
        }), this.addValue(t, r)), r
    }
    readValue(t) {
        var n;
        return this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : (n = this.getBaseTargetFromProps(this.props, t)) !== null && n !== void 0 ? n : this.readValueFromInstance(this.current, t, this.options)
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var n;
        const {
            initial: r
        } = this.props, s = typeof r == "string" || typeof r == "object" ? (n = su(this.props, r)) === null || n === void 0 ? void 0 : n[t] : void 0;
        if (r && s !== void 0) return s;
        const i = this.getBaseTargetFromProps(this.props, t);
        return i !== void 0 && !be(i) ? i : this.initialValues[t] !== void 0 && s === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new mu), this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
}
class mp extends Y1 {
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        return t.style ? t.style[n] : void 0
    }
    removeValueFromRenderState(t, {
        vars: n,
        style: r
    }) {
        delete n[t], delete r[t]
    }
    makeTargetAnimatableFromInstance({
        transition: t,
        transitionEnd: n,
        ...r
    }, {
        transformValues: s
    }, i) {
        let o = dv(r, t || {}, this);
        if (s && (n && (n = s(n)), r && (r = s(r)), o && (o = s(o))), i) {
            uv(this, r, o);
            const a = $1(this, r, o, n);
            n = a.transitionEnd, r = a.target
        }
        return {
            transition: t,
            transitionEnd: n,
            ...r
        }
    }
}

function Q1(e) {
    return window.getComputedStyle(e)
}
class X1 extends mp {
    constructor() {
        super(...arguments), this.type = "html"
    }
    readValueFromInstance(t, n) {
        if (kn.has(n)) {
            const r = au(n);
            return r && r.default || 0
        } else {
            const r = Q1(t),
                s = (eh(n) ? r.getPropertyValue(n) : r[n]) || 0;
            return typeof s == "string" ? s.trim() : s
        }
    }
    measureInstanceViewportBox(t, {
        transformPagePoint: n
    }) {
        return ep(t, n)
    }
    build(t, n, r, s) {
        qa(t, n, r, s.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n) {
        return ru(t, n)
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(), delete this.childSubscription);
        const {
            children: t
        } = this.props;
        be(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }))
    }
    renderInstance(t, n, r, s) {
        oh(t, n, r, s)
    }
}
class Z1 extends mp {
    constructor() {
        super(...arguments), this.type = "svg", this.isSVGTag = !1
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (kn.has(n)) {
            const r = au(n);
            return r && r.default || 0
        }
        return n = lh.has(n) ? n : Ya(n), t.getAttribute(n)
    }
    measureInstanceViewportBox() {
        return se()
    }
    scrapeMotionValuesFromProps(t, n) {
        return uh(t, n)
    }
    build(t, n, r, s) {
        tu(t, n, r, this.isSVGTag, s.transformTemplate)
    }
    renderInstance(t, n, r, s) {
        ah(t, n, r, s)
    }
    mount(t) {
        this.isSVGTag = nu(t.tagName), super.mount(t)
    }
}
const J1 = (e, t) => Ja(e) ? new Z1(t, {
        enableHardwareAcceleration: !1
    }) : new X1(t, {
        enableHardwareAcceleration: !0
    }),
    q1 = {
        layout: {
            ProjectionNode: up,
            MeasureLayout: np
        }
    },
    ew = { ...Pv,
        ...Kx,
        ...M1,
        ...q1
    },
    _ = nx((e, t) => Rx(e, t, ew, J1));

function hp() {
    const e = N.useRef(!1);
    return Ka(() => (e.current = !0, () => {
        e.current = !1
    }), []), e
}

function tw() {
    const e = hp(),
        [t, n] = N.useState(0),
        r = N.useCallback(() => {
            e.current && n(t + 1)
        }, [t]);
    return [N.useCallback(() => U.postRender(r), [r]), t]
}
class nw extends N.Component {
    getSnapshotBeforeUpdate(t) {
        const n = this.props.childRef.current;
        if (n && t.isPresent && !this.props.isPresent) {
            const r = this.props.sizeRef.current;
            r.height = n.offsetHeight || 0, r.width = n.offsetWidth || 0, r.top = n.offsetTop, r.left = n.offsetLeft
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}

function rw({
    children: e,
    isPresent: t
}) {
    const n = N.useId(),
        r = N.useRef(null),
        s = N.useRef({
            width: 0,
            height: 0,
            top: 0,
            left: 0
        });
    return N.useInsertionEffect(() => {
        const {
            width: i,
            height: o,
            top: a,
            left: u
        } = s.current;
        if (t || !r.current || !i || !o) return;
        r.current.dataset.motionPopId = n;
        const c = document.createElement("style");
        return document.head.appendChild(c), c.sheet && c.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${i}px !important;
            height: ${o}px !important;
            top: ${a}px !important;
            left: ${u}px !important;
          }
        `), () => {
            document.head.removeChild(c)
        }
    }, [t]), N.createElement(nw, {
        isPresent: t,
        childRef: r,
        sizeRef: s
    }, N.cloneElement(e, {
        ref: r
    }))
}
const Wo = ({
    children: e,
    initial: t,
    isPresent: n,
    onExitComplete: r,
    custom: s,
    presenceAffectsLayout: i,
    mode: o
}) => {
    const a = ch(sw),
        u = N.useId(),
        c = N.useMemo(() => ({
            id: u,
            initial: t,
            isPresent: n,
            custom: s,
            onExitComplete: d => {
                a.set(d, !0);
                for (const f of a.values())
                    if (!f) return;
                r && r()
            },
            register: d => (a.set(d, !1), () => a.delete(d))
        }), i ? void 0 : [n]);
    return N.useMemo(() => {
        a.forEach((d, f) => a.set(f, !1))
    }, [n]), N.useEffect(() => {
        !n && !a.size && r && r()
    }, [n]), o === "popLayout" && (e = N.createElement(rw, {
        isPresent: n
    }, e)), N.createElement(Ji.Provider, {
        value: c
    }, e)
};

function sw() {
    return new Map
}

function iw(e) {
    return N.useEffect(() => () => e(), [])
}
const on = e => e.key || "";

function ow(e, t) {
    e.forEach(n => {
        const r = on(n);
        t.set(r, n)
    })
}

function lw(e) {
    const t = [];
    return N.Children.forEach(e, n => {
        N.isValidElement(n) && t.push(n)
    }), t
}
const wn = ({
        children: e,
        custom: t,
        initial: n = !0,
        onExitComplete: r,
        exitBeforeEnter: s,
        presenceAffectsLayout: i = !0,
        mode: o = "sync"
    }) => {
        const a = N.useContext(Za).forceRender || tw()[0],
            u = hp(),
            c = lw(e);
        let d = c;
        const f = N.useRef(new Map).current,
            m = N.useRef(d),
            x = N.useRef(new Map).current,
            y = N.useRef(!0);
        if (Ka(() => {
                y.current = !1, ow(c, x), m.current = d
            }), iw(() => {
                y.current = !0, x.clear(), f.clear()
            }), y.current) return N.createElement(N.Fragment, null, d.map(h => N.createElement(Wo, {
            key: on(h),
            isPresent: !0,
            initial: n ? void 0 : !1,
            presenceAffectsLayout: i,
            mode: o
        }, h)));
        d = [...d];
        const v = m.current.map(on),
            j = c.map(on),
            g = v.length;
        for (let h = 0; h < g; h++) {
            const p = v[h];
            j.indexOf(p) === -1 && !f.has(p) && f.set(p, void 0)
        }
        return o === "wait" && f.size && (d = []), f.forEach((h, p) => {
            if (j.indexOf(p) !== -1) return;
            const w = x.get(p);
            if (!w) return;
            const S = v.indexOf(p);
            let T = h;
            if (!T) {
                const k = () => {
                    f.delete(p);
                    const C = Array.from(x.keys()).filter(A => !j.includes(A));
                    if (C.forEach(A => x.delete(A)), m.current = c.filter(A => {
                            const M = on(A);
                            return M === p || C.includes(M)
                        }), !f.size) {
                        if (u.current === !1) return;
                        a(), r && r()
                    }
                };
                T = N.createElement(Wo, {
                    key: on(w),
                    isPresent: !1,
                    onExitComplete: k,
                    custom: t,
                    presenceAffectsLayout: i,
                    mode: o
                }, w), f.set(p, T)
            }
            d.splice(S, 0, T)
        }), d = d.map(h => {
            const p = h.key;
            return f.has(p) ? h : N.createElement(Wo, {
                key: on(h),
                isPresent: !0,
                presenceAffectsLayout: i,
                mode: o
            }, h)
        }), N.createElement(N.Fragment, null, f.size ? d : d.map(h => N.cloneElement(h)))
    },
    pp = N.createContext(void 0),
    aw = {
        en: {
            "header.title": "SignalPro Neural Terminal",
            "header.subtitle": "Advanced AI-powered market intelligence with real-time neural analysis",
            "header.disconnect": "Disconnect",
            "login.title": "SignalPro",
            "login.subtitle": "AI-Powered Neural Trading Terminal",
            "login.description": "Enter neural access key to unlock advanced market intelligence",
            "login.accessKey": "Neural Access Key",
            "login.placeholder": "ENTER-NEURAL-KEY",
            "login.button": "ACCESS NEURAL TERMINAL",
            "login.processing": "NEURAL ANALYSIS...",
            "login.error": "Access denied. Invalid neural key sequence.",
            "login.telegram": "For subscription access, contact our Telegram support →",
            "login.status.network": "Neural Network: ACTIVE",
            "login.status.feed": "Market Feed: LIVE",
            "login.status.core": "AI Core: READY",
            "tabs.signals": "Trading Signals",
            "tabs.aiScanner": "AI Market Scanner",
            "signals.step1": "Step 1: Currency Pairs",
            "signals.step2": "Step 2: Trade Duration",
            "signals.step3": "Step 3: Generate Signal",
            "signals.generate": "GENERATE NEURAL SIGNAL",
            "signals.processing": "NEURAL PROCESSING...",
            "signals.ready": "READY",
            "signals.neuralStatus": "Neural Status",
            "signals.neuralChart": "Neural Chart Interface",
            "signals.selectPair": "Select a currency pair from the neural control panel to initialize live chart analysis",
            "signals.signalAnalysis": "Neural Signal Analysis",
            "signals.neuralUpdate": "Neural Update",
            "signals.processing.title": "Neural Network Processing",
            "signals.processing.subtitle": "Advanced AI algorithms analyzing",
            "signals.processing.synthesis": "neural prediction synthesis",
            "signals.processing.pattern": "Pattern Recognition",
            "signals.processing.risk": "Risk Assessment",
            "signals.processing.generation": "Signal Generation",
            "signals.recommendation": "Recommendation: Enter",
            "signals.pattern": "Pattern",
            "signals.risk": "Risk",
            "signals.analysis": "Neural Market Analysis",
            "signals.entryStrategy": "Neural Entry Strategy",
            "signals.exitStrategy": "Neural Exit Strategy",
            "signals.rsi": "Neural RSI",
            "signals.method": "AI Method",
            "signals.frame": "Neural Frame",
            "signals.standby": "Neural Network Standby",
            "signals.standby.subtitle": "Complete the 3-step neural initialization process to generate advanced trading signals",
            "signals.standby.pair": "Currency Pair",
            "signals.standby.duration": "Duration",
            "signals.standby.signal": "Neural Signal",
            "signals.searchPairs": "Search currency pairs...",
            "signals.selectDuration": "Select trade duration",
            "signals.startAnalysis": "START SIGNAL ANALYSIS",
            "scanner.title": "AI Market Scanner",
            "scanner.subtitle": "Advanced neural network analysis for cryptocurrency markets",
            "scanner.placeholder": "Enter cryptocurrency symbol (e.g., BTC, ETH, ARB)",
            "scanner.analyze": "Analyze",
            "scanner.analyzing": "Analyzing...",
            "scanner.quickSelect": "Quick Select:",
            "scanner.processing.title": "AI Neural Network Processing",
            "scanner.processing.subtitle": "Analyzing",
            "scanner.processing.data": "market data...",
            "scanner.processing.indicators": "Technical Indicators",
            "scanner.processing.patterns": "Pattern Recognition",
            "scanner.processing.assessment": "Risk Assessment",
            "scanner.confidence": "AI Confidence",
            "scanner.recommendation": "Recommendation: Enter",
            "scanner.analysis": "AI Neural Analysis",
            "scanner.entry": "Entry Point",
            "scanner.entryDesc": "Optimal entry level",
            "scanner.takeProfit": "Take Profit",
            "scanner.takeProfitDesc": "Target profit level",
            "scanner.stopLoss": "Stop Loss",
            "scanner.stopLossDesc": "Risk management level",
            "scanner.timeframe": "Timeframe",
            "scanner.volume": "Volume",
            "scanner.momentum": "Momentum",
            "scanner.ready": "AI Ready for Analysis",
            "scanner.ready.subtitle": "Enter a cryptocurrency symbol above to begin advanced neural network market analysis",
            "scanner.completed": "Analysis completed at",
            "telegram.title": "Premium Trading Signals",
            "telegram.subtitle": "Want full access or a custom subscription?",
            "telegram.contact": "Contact the developer on Telegram:",
            "telegram.button": "Contact on Telegram",
            "common.low": "Low",
            "common.medium": "Medium",
            "common.high": "High",
            "common.buy": "BUY",
            "common.sell": "SELL",
            "common.hold": "HOLD",
            "common.bullish": "Bullish",
            "common.bearish": "Bearish",
            "common.neutral": "Neutral",
            "common.long": "Long",
            "common.short": "Short",
            "common.strong": "Strong",
            "common.weak": "Weak"
        },
        ar: {
            "header.title": "محطة سيجنال برو العصبية",
            "header.subtitle": "ذكاء السوق المتقدم المدعوم بالذكاء الاصطناعي مع التحليل العصبي في الوقت الفعلي",
            "header.disconnect": "قطع الاتصال",
            "login.title": "سيجنال برو",
            "login.subtitle": "محطة التداول العصبية المدعومة بالذكاء الاصطناعي",
            "login.description": "أدخل مفتاح الوصول العصبي لفتح ذكاء السوق المتقدم",
            "login.accessKey": "مفتاح الوصول العصبي",
            "login.placeholder": "أدخل-المفتاح-العصبي",
            "login.button": "الوصول للمحطة العصبية",
            "login.processing": "التحليل العصبي...",
            "login.error": "تم رفض الوصول. تسلسل المفتاح العصبي غير صحيح.",
            "login.telegram": "للحصول على اشتراك، تواصل مع دعم تيليجرام ←",
            "login.status.network": "الشبكة العصبية: نشطة",
            "login.status.feed": "تغذية السوق: مباشرة",
            "login.status.core": "نواة الذكاء الاصطناعي: جاهزة",
            "tabs.signals": "إشارات التداول",
            "tabs.aiScanner": "ماسح السوق بالذكاء الاصطناعي",
            "signals.step1": "الخطوة 1: أزواج العملات",
            "signals.step2": "الخطوة 2: مدة التداول",
            "signals.step3": "الخطوة 3: توليد الإشارة",
            "signals.generate": "توليد الإشارة العصبية",
            "signals.processing": "المعالجة العصبية...",
            "signals.ready": "جاهز",
            "signals.neuralStatus": "الحالة العصبية",
            "signals.neuralChart": "واجهة الرسم البياني العصبي",
            "signals.selectPair": "اختر زوج عملة من لوحة التحكم العصبية لتهيئة تحليل الرسم البياني المباشر",
            "signals.signalAnalysis": "تحليل الإشارة العصبية",
            "signals.neuralUpdate": "التحديث العصبي",
            "signals.processing.title": "معالجة الشبكة العصبية",
            "signals.processing.subtitle": "خوارزميات الذكاء الاصطناعي المتقدمة تحلل",
            "signals.processing.synthesis": "تركيب التنبؤ العصبي",
            "signals.processing.pattern": "التعرف على الأنماط",
            "signals.processing.risk": "تقييم المخاطر",
            "signals.processing.generation": "توليد الإشارة",
            "signals.recommendation": "التوصية: ادخل",
            "signals.pattern": "النمط",
            "signals.risk": "المخاطرة",
            "signals.analysis": "تحليل السوق العصبي",
            "signals.entryStrategy": "استراتيجية الدخول العصبية",
            "signals.exitStrategy": "استراتيجية الخروج العصبية",
            "signals.rsi": "مؤشر القوة النسبية العصبي",
            "signals.method": "طريقة الذكاء الاصطناعي",
            "signals.frame": "الإطار العصبي",
            "signals.standby": "الشبكة العصبية في وضع الاستعداد",
            "signals.standby.subtitle": "أكمل عملية التهيئة العصبية المكونة من 3 خطوات لتوليد إشارات التداول المتقدمة",
            "signals.standby.pair": "زوج العملة",
            "signals.standby.duration": "المدة",
            "signals.standby.signal": "الإشارة العصبية",
            "signals.searchPairs": "البحث في أزواج العملات...",
            "signals.selectDuration": "اختر مدة التداول",
            "signals.startAnalysis": "بدء تحليل الإشارة",
            "scanner.title": "ماسح السوق بالذكاء الاصطناعي",
            "scanner.subtitle": "تحليل الشبكة العصبية المتقدم لأسواق العملات المشفرة",
            "scanner.placeholder": "أدخل رمز العملة المشفرة (مثل BTC، ETH، ARB)",
            "scanner.analyze": "تحليل",
            "scanner.analyzing": "جاري التحليل...",
            "scanner.quickSelect": "اختيار سريع:",
            "scanner.processing.title": "معالجة الشبكة العصبية للذكاء الاصطناعي",
            "scanner.processing.subtitle": "تحليل",
            "scanner.processing.data": "بيانات السوق...",
            "scanner.processing.indicators": "المؤشرات الفنية",
            "scanner.processing.patterns": "التعرف على الأنماط",
            "scanner.processing.assessment": "تقييم المخاطر",
            "scanner.confidence": "ثقة الذكاء الاصطناعي",
            "scanner.recommendation": "التوصية: ادخل",
            "scanner.analysis": "التحليل العصبي للذكاء الاصطناعي",
            "scanner.entry": "نقطة الدخول",
            "scanner.entryDesc": "مستوى الدخول الأمثل",
            "scanner.takeProfit": "جني الأرباح",
            "scanner.takeProfitDesc": "مستوى الربح المستهدف",
            "scanner.stopLoss": "وقف الخسارة",
            "scanner.stopLossDesc": "مستوى إدارة المخاطر",
            "scanner.timeframe": "الإطار الزمني",
            "scanner.volume": "الحجم",
            "scanner.momentum": "الزخم",
            "scanner.ready": "الذكاء الاصطناعي جاهز للتحليل",
            "scanner.ready.subtitle": "أدخل رمز العملة المشفرة أعلاه لبدء تحليل الشبكة العصبية المتقدم",
            "scanner.completed": "تم إكمال التحليل في",
            "telegram.title": "إشارات التداول المميزة",
            "telegram.subtitle": "تريد الوصول الكامل أو اشتراك مخصص؟",
            "telegram.contact": "تواصل مع المطور على تيليجرام:",
            "telegram.button": "تواصل عبر تيليجرام",
            "common.low": "منخفض",
            "common.medium": "متوسط",
            "common.high": "عالي",
            "common.buy": "شراء",
            "common.sell": "بيع",
            "common.hold": "انتظار",
            "common.bullish": "صاعد",
            "common.bearish": "هابط",
            "common.neutral": "محايد",
            "common.long": "طويل",
            "common.short": "قصير",
            "common.strong": "قوي",
            "common.weak": "ضعيف"
        }
    },
    uw = ({
        children: e
    }) => {
        const [t, n] = N.useState("en");
        N.useEffect(() => {
            const i = localStorage.getItem("signalpro-language");
            i && (i === "en" || i === "ar") && n(i)
        }, []), N.useEffect(() => {
            localStorage.setItem("signalpro-language", t), document.documentElement.dir = t === "ar" ? "rtl" : "ltr", document.documentElement.lang = t
        }, [t]);
        const r = i => aw[t][i] || i,
            s = t === "ar";
        return l.jsx(pp.Provider, {
            value: {
                language: t,
                setLanguage: n,
                t: r,
                isRTL: s
            },
            children: e
        })
    },
    hs = () => {
        const e = N.useContext(pp);
        if (!e) throw new Error("useLanguage must be used within a LanguageProvider");
        return e
    };
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var cw = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dw = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(),
    z = (e, t) => {
        const n = N.forwardRef(({
            color: r = "currentColor",
            size: s = 24,
            strokeWidth: i = 2,
            absoluteStrokeWidth: o,
            className: a = "",
            children: u,
            ...c
        }, d) => N.createElement("svg", {
            ref: d,
            ...cw,
            width: s,
            height: s,
            stroke: r,
            strokeWidth: o ? Number(i) * 24 / Number(s) : i,
            className: ["lucide", `lucide-${dw(e)}`, a].join(" "),
            ...c
        }, [...t.map(([f, m]) => N.createElement(f, m)), ...Array.isArray(u) ? u : [u]]));
        return n.displayName = `${e}`, n
    };
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sn = z("Activity", [
    ["path", {
        d: "M22 12h-4l-3 9L9 3l-3 9H2",
        key: "d5dnw9"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gp = z("AlertTriangle", [
    ["path", {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",
        key: "c3ski4"
    }],
    ["path", {
        d: "M12 9v4",
        key: "juzpu7"
    }],
    ["path", {
        d: "M12 17h.01",
        key: "p32p05"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mi = z("BarChart3", [
    ["path", {
        d: "M3 3v18h18",
        key: "1s2lah"
    }],
    ["path", {
        d: "M18 17V9",
        key: "2bz60n"
    }],
    ["path", {
        d: "M13 17V5",
        key: "1frdt8"
    }],
    ["path", {
        d: "M8 17v-3",
        key: "17ska0"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ir = z("Brain", [
    ["path", {
        d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
        key: "l5xja"
    }],
    ["path", {
        d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
        key: "ep3f8r"
    }],
    ["path", {
        d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",
        key: "1p4c4q"
    }],
    ["path", {
        d: "M17.599 6.5a3 3 0 0 0 .399-1.375",
        key: "tmeiqw"
    }],
    ["path", {
        d: "M6.003 5.125A3 3 0 0 0 6.401 6.5",
        key: "105sqy"
    }],
    ["path", {
        d: "M3.477 10.896a4 4 0 0 1 .585-.396",
        key: "ql3yin"
    }],
    ["path", {
        d: "M19.938 10.5a4 4 0 0 1 .585.396",
        key: "1qfode"
    }],
    ["path", {
        d: "M6 18a4 4 0 0 1-1.967-.516",
        key: "2e4loj"
    }],
    ["path", {
        d: "M19.967 17.484A4 4 0 0 1 18 18",
        key: "159ez6"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zl = z("Calculator", [
    ["rect", {
        width: "16",
        height: "20",
        x: "4",
        y: "2",
        rx: "2",
        key: "1nb95v"
    }],
    ["line", {
        x1: "8",
        x2: "16",
        y1: "6",
        y2: "6",
        key: "x4nwl0"
    }],
    ["line", {
        x1: "16",
        x2: "16",
        y1: "14",
        y2: "18",
        key: "wjye3r"
    }],
    ["path", {
        d: "M16 10h.01",
        key: "1m94wz"
    }],
    ["path", {
        d: "M12 10h.01",
        key: "1nrarc"
    }],
    ["path", {
        d: "M8 10h.01",
        key: "19clt8"
    }],
    ["path", {
        d: "M12 14h.01",
        key: "1etili"
    }],
    ["path", {
        d: "M8 14h.01",
        key: "6423bh"
    }],
    ["path", {
        d: "M12 18h.01",
        key: "mhygvu"
    }],
    ["path", {
        d: "M8 18h.01",
        key: "lrp35t"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zs = z("CheckCircle", [
    ["path", {
        d: "M22 11.08V12a10 10 0 1 1-5.93-9.14",
        key: "g774vq"
    }],
    ["path", {
        d: "m9 11 3 3L22 4",
        key: "1pflzl"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dn = z("Clock", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["polyline", {
        points: "12 6 12 12 16 14",
        key: "68esgv"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fw = z("Copy", [
    ["rect", {
        width: "14",
        height: "14",
        x: "8",
        y: "8",
        rx: "2",
        ry: "2",
        key: "17jyea"
    }],
    ["path", {
        d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
        key: "zix9uf"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ed = z("Crown", [
    ["path", {
        d: "m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14",
        key: "zkxr6b"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Li = z("DollarSign", [
    ["line", {
        x1: "12",
        x2: "12",
        y1: "2",
        y2: "22",
        key: "7eqyqh"
    }],
    ["path", {
        d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
        key: "1b0p4s"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mw = z("EyeOff", [
    ["path", {
        d: "M9.88 9.88a3 3 0 1 0 4.24 4.24",
        key: "1jxqfv"
    }],
    ["path", {
        d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",
        key: "9wicm4"
    }],
    ["path", {
        d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",
        key: "1jreej"
    }],
    ["line", {
        x1: "2",
        x2: "22",
        y1: "2",
        y2: "22",
        key: "a6p6uj"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hw = z("Eye", [
    ["path", {
        d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",
        key: "rwhkz3"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "3",
        key: "1v7zrd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pw = z("Globe", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["path", {
        d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
        key: "13o1zl"
    }],
    ["path", {
        d: "M2 12h20",
        key: "9i4pu4"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bd = z("Lock", [
    ["rect", {
        width: "18",
        height: "11",
        x: "3",
        y: "11",
        rx: "2",
        ry: "2",
        key: "1w4ew1"
    }],
    ["path", {
        d: "M7 11V7a5 5 0 0 1 10 0v4",
        key: "fwvmzm"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gw = z("LogOut", [
    ["path", {
        d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
        key: "1uf3rs"
    }],
    ["polyline", {
        points: "16 17 21 12 16 7",
        key: "1gabdz"
    }],
    ["line", {
        x1: "21",
        x2: "9",
        y1: "12",
        y2: "12",
        key: "1uyos4"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xw = z("Menu", [
    ["line", {
        x1: "4",
        x2: "20",
        y1: "12",
        y2: "12",
        key: "1e0a9i"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "6",
        y2: "6",
        key: "1owob3"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "18",
        y2: "18",
        key: "yk5zj1"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xp = z("MessageCircle", [
    ["path", {
        d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
        key: "vv11sd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ir = z("RotateCcw", [
    ["path", {
        d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
        key: "1357e3"
    }],
    ["path", {
        d: "M3 3v5h5",
        key: "1xhq8a"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yp = z("Search", [
    ["circle", {
        cx: "11",
        cy: "11",
        r: "8",
        key: "4ej97u"
    }],
    ["path", {
        d: "m21 21-4.3-4.3",
        key: "1qie3q"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yw = z("Send", [
    ["path", {
        d: "m22 2-7 20-4-9-9-4Z",
        key: "1q3vgg"
    }],
    ["path", {
        d: "M22 2 11 13",
        key: "nzbqef"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Di = z("Shield", [
    ["path", {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ad = z("Star", [
    ["polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
        key: "8f66p6"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bt = z("Target", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "6",
        key: "1vlfrh"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "2",
        key: "1c9p78"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hu = z("TrendingDown", [
    ["polyline", {
        points: "22 17 13.5 8.5 8.5 13.5 2 7",
        key: "1r2t7k"
    }],
    ["polyline", {
        points: "16 17 22 17 22 11",
        key: "11uiuu"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gt = z("TrendingUp", [
    ["polyline", {
        points: "22 7 13.5 15.5 8.5 10.5 2 17",
        key: "126l90"
    }],
    ["polyline", {
        points: "16 7 22 7 22 13",
        key: "kwv8wd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Md = z("Wallet", [
    ["path", {
        d: "M21 12V7H5a2 2 0 0 1 0-4h14v4",
        key: "195gfw"
    }],
    ["path", {
        d: "M3 5v14a2 2 0 0 0 2 2h16v-5",
        key: "195n9w"
    }],
    ["path", {
        d: "M18 12a2 2 0 0 0 0 4h4v-4Z",
        key: "vllfpd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vw = z("X", [
    ["path", {
        d: "M18 6 6 18",
        key: "1bl5f8"
    }],
    ["path", {
        d: "m6 6 12 12",
        key: "d8bk6v"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const or = z("Zap", [
        ["polygon", {
            points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2",
            key: "45s27k"
        }]
    ]),
    Jl = () => {
        const {
            language: e,
            setLanguage: t,
            isRTL: n
        } = hs();
        return l.jsxs(_.div, {
            className: "flex items-center space-x-2 bg-gray-900 rounded-xl px-4 py-2 border border-gray-700",
            initial: {
                opacity: 0,
                scale: .9
            },
            animate: {
                opacity: 1,
                scale: 1
            },
            transition: {
                duration: .2
            },
            children: [l.jsx(pw, {
                className: "w-4 h-4 text-gray-400"
            }), l.jsxs("div", {
                className: "flex space-x-1",
                children: [l.jsx("button", {
                    onClick: () => t("en"),
                    className: `px-3 py-1 rounded-lg text-sm font-bold transition-all duration-200 ${e==="en"?"btn-primary":"text-gray-400 hover:text-white"}`,
                    children: "EN"
                }), l.jsx("button", {
                    onClick: () => t("ar"),
                    className: `px-3 py-1 rounded-lg text-sm font-bold transition-all duration-200 ${e==="ar"?"btn-primary":"text-gray-400 hover:text-white"}`,
                    children: "عر"
                })]
            })]
        })
    },
    ww = ({
        onLogin: e
    }) => {
        const {
            t,
            isRTL: n
        } = hs(), [r, s] = N.useState(""), [i, o] = N.useState(!1), [a, u] = N.useState(!1), [c, d] = N.useState(""), f = "TRADER2024";
        N.useEffect(() => {
            const y = () => {
                var p;
                const j = document.createElement("div"),
                    g = ["candle-green", "candle-red", "candle-orange"],
                    h = g[Math.floor(Math.random() * g.length)];
                j.className = `candle ${h}`, j.style.left = Math.random() * 100 + "%", j.style.height = 20 + Math.random() * 40 + "px", j.style.animationDelay = Math.random() * 4 + "s", j.style.animationDuration = 3 + Math.random() * 2 + "s", (p = document.getElementById("candles-container")) == null || p.appendChild(j), setTimeout(() => {
                    j.remove()
                }, 8e3)
            };
            for (let j = 0; j < 15; j++) setTimeout(() => y(), j * 200);
            const v = setInterval(y, 800);
            return () => clearInterval(v)
        }, []);
        const m = async y => {
                y.preventDefault(), o(!0), d(""), setTimeout(() => {
                    r === f ? e(!0) : (d(t("login.error")), s("")), o(!1)
                }, 1500)
            },
            x = () => {
                window.open("https://t.me/ytradix", "_blank")
            };
        return l.jsxs("div", {
            className: "min-h-screen bg-black relative overflow-hidden",
            children: [l.jsx("div", {
                id: "candles-container",
                className: "absolute inset-0 pointer-events-none opacity-20"
            }), l.jsx("div", {
                className: `absolute top-4 sm:top-6 z-20 ${n?"left-4 sm:left-6":"right-4 sm:right-6"}`,
                children: l.jsx(Jl, {})
            }), l.jsx("div", {
                className: "flex items-center justify-center min-h-screen p-4 relative z-10",
                children: l.jsxs(_.div, {
                    className: "w-full max-w-md fade-in",
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .3
                    },
                    children: [l.jsxs(_.div, {
                        className: `text-center mb-6 sm:mb-8 ${n?"text-right":"text-left"}`,
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            delay: .1
                        },
                        children: [l.jsx("div", {
                            className: "inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 glow-orange",
                            children: l.jsx(Gt, {
                                className: "w-8 h-8 sm:w-10 sm:h-10 text-white"
                            })
                        }), l.jsx("h1", {
                            className: "text-responsive-xl font-black text-white mb-2 sm:mb-3",
                            children: "Pro Trading"
                        }), l.jsxs("div", {
                            className: `flex items-center justify-center space-x-2 mb-3 sm:mb-4 ${n?"flex-row-reverse space-x-reverse":""}`,
                            children: [l.jsx(ir, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-primary"
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm sm:text-lg font-semibold",
                                children: "AI-Powered Neural Trading Terminal"
                            })]
                        }), l.jsx("p", {
                            className: "text-gray-500 text-sm sm:text-base",
                            children: "Enter neural access key to unlock advanced market intelligence"
                        })]
                    }), l.jsx(_.div, {
                        className: "glass-morphism-strong rounded-xl sm:rounded-2xl p-6 sm:p-8 glow-orange",
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .2
                        },
                        children: l.jsxs("form", {
                            onSubmit: m,
                            className: "space-y-4 sm:space-y-6",
                            children: [l.jsxs("div", {
                                children: [l.jsxs("label", {
                                    htmlFor: "secretCode",
                                    className: `block text-sm font-bold text-gray-300 mb-2 sm:mb-3 flex items-center ${n?"flex-row-reverse":""}`,
                                    children: [l.jsx(bd, {
                                        className: `w-4 h-4 text-primary ${n?"ml-2":"mr-2"}`
                                    }), "Neural Access Key"]
                                }), l.jsxs("div", {
                                    className: "relative",
                                    children: [l.jsx("div", {
                                        className: `absolute inset-y-0 pl-3 sm:pl-4 flex items-center pointer-events-none ${n?"right-0":"left-0"}`,
                                        children: l.jsx(bd, {
                                            className: "h-4 w-4 sm:h-5 sm:w-5 text-gray-400"
                                        })
                                    }), l.jsx("input", {
                                        type: a ? "text" : "password",
                                        id: "secretCode",
                                        value: r,
                                        onChange: y => s(y.target.value.toUpperCase()),
                                        className: `block w-full py-3 sm:py-4 bg-gray-900 border border-gray-700 rounded-lg sm:rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 font-mono text-sm sm:text-lg tracking-wider ${n?"pr-10 sm:pr-12 pl-10 sm:pl-14 text-right":"pl-10 sm:pl-12 pr-10 sm:pr-14"}`,
                                        placeholder: "ENTER-NEURAL-KEY",
                                        required: !0,
                                        dir: n ? "rtl" : "ltr"
                                    }), l.jsx("button", {
                                        type: "button",
                                        onClick: () => u(!a),
                                        className: `absolute inset-y-0 pr-3 sm:pr-4 flex items-center ${n?"left-0":"right-0"}`,
                                        children: a ? l.jsx(mw, {
                                            className: "h-4 w-4 sm:h-5 sm:w-5 text-gray-400 hover:text-gray-300"
                                        }) : l.jsx(hw, {
                                            className: "h-4 w-4 sm:h-5 sm:w-5 text-gray-400 hover:text-gray-300"
                                        })
                                    })]
                                })]
                            }), l.jsxs("div", {
                                className: "text-center",
                                children: [l.jsx("p", {
                                    className: "text-gray-400 text-xs sm:text-sm mb-2",
                                    children: "For purchasing access or custom subscriptions, contact us on Telegram:"
                                }), l.jsxs("button", {
                                    type: "button",
                                    onClick: x,
                                    className: "inline-flex items-center text-primary hover:text-primary-light font-bold text-sm sm:text-lg transition-colors px-3 sm:px-4 py-2 btn-secondary rounded-lg sm:rounded-xl",
                                    children: [l.jsx(xp, {
                                        className: "w-4 h-4 sm:w-5 sm:h-5 mr-2"
                                    }), "@YTradix"]
                                })]
                            }), c && l.jsx("div", {
                                className: "p-3 sm:p-4 bg-red-900/20 border border-red-500/30 rounded-lg sm:rounded-xl",
                                children: l.jsxs("p", {
                                    className: `text-red-400 text-xs sm:text-sm font-medium flex items-center ${n?"flex-row-reverse":""}`,
                                    children: [l.jsx(or, {
                                        className: `w-3 h-3 sm:w-4 sm:h-4 ${n?"ml-2":"mr-2"}`
                                    }), c]
                                })
                            }), l.jsx("button", {
                                type: "submit",
                                disabled: i || !r,
                                className: "w-full responsive-button btn-primary disabled:opacity-50 disabled:cursor-not-allowed font-bold rounded-lg sm:rounded-xl",
                                children: i ? l.jsxs("div", {
                                    className: `flex items-center justify-center ${n?"flex-row-reverse":""}`,
                                    children: [l.jsx("div", {
                                        className: "w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2 sm:mr-3"
                                    }), l.jsx("span", {
                                        className: "font-mono text-sm sm:text-base",
                                        children: "NEURAL ANALYSIS..."
                                    })]
                                }) : l.jsxs("div", {
                                    className: `flex items-center justify-center ${n?"flex-row-reverse":""}`,
                                    children: [l.jsx(or, {
                                        className: `w-4 h-4 sm:w-5 sm:h-5 ${n?"ml-2":"mr-2"}`
                                    }), l.jsx("span", {
                                        className: "font-mono text-sm sm:text-base",
                                        children: "ACCESS NEURAL TERMINAL"
                                    })]
                                })
                            })]
                        })
                    }), l.jsx(_.div, {
                        className: "text-center mt-4 sm:mt-6",
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            delay: .4
                        },
                        children: l.jsxs("div", {
                            className: `flex justify-center space-x-4 sm:space-x-6 text-xs sm:text-sm mobile-flex ${n?"flex-row-reverse space-x-reverse":""}`,
                            children: [l.jsxs("div", {
                                className: "flex items-center",
                                children: [l.jsx("div", {
                                    className: `w-2 h-2 bg-primary rounded-full pulse-subtle ${n?"ml-2":"mr-2"}`
                                }), l.jsx("span", {
                                    className: "text-gray-500 font-mono",
                                    children: "Neural Network: ACTIVE"
                                })]
                            }), l.jsxs("div", {
                                className: "flex items-center",
                                children: [l.jsx("div", {
                                    className: `w-2 h-2 bg-green-400 rounded-full pulse-subtle ${n?"ml-2":"mr-2"}`
                                }), l.jsx("span", {
                                    className: "text-gray-500 font-mono",
                                    children: "Market Feed: LIVE"
                                })]
                            })]
                        })
                    })]
                })
            })]
        })
    },
    gt = ({
        isThinking: e = !1,
        size: t = "medium"
    }) => {
        const n = {
                small: "w-8 h-8",
                medium: "w-12 h-12",
                large: "w-16 h-16"
            },
            r = {
                small: "w-4 h-4",
                medium: "w-6 h-6",
                large: "w-8 h-8"
            };
        return l.jsx("div", {
            className: `${n[t]} relative flex items-center justify-center`,
            children: l.jsxs("div", {
                className: `relative ${n[t]} bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center glow-orange`,
                children: [l.jsx(ir, {
                    className: `${r[t]} text-white`
                }), e && l.jsx(_.div, {
                    className: "absolute inset-0 rounded-full border-2 border-orange-400/50",
                    animate: {
                        scale: [1, 1.3, 1],
                        opacity: [.5, 0, .5]
                    },
                    transition: {
                        duration: 1.5,
                        repeat: 1 / 0,
                        ease: "easeOut"
                    }
                })]
            })
        })
    },
    Sw = () => {
        const [e, t] = N.useState(""), [n, r] = N.useState(""), [s, i] = N.useState(!1), [o, a] = N.useState(null), [u, c] = N.useState(null), d = ["EUR/USD OTC", "GBP/USD OTC", "USD/JPY OTC", "AUD/USD OTC", "USD/CAD OTC", "USD/CHF OTC", "NZD/USD OTC", "EUR/GBP OTC", "EUR/JPY OTC", "GBP/JPY OTC", "AUD/JPY OTC", "CAD/JPY OTC", "EUR/CHF OTC", "GBP/CHF OTC", "AUD/CHF OTC", "EUR/AUD OTC", "GBP/AUD OTC", "EUR/CAD OTC", "GBP/CAD OTC", "AUD/CAD OTC", "NZD/CAD OTC", "EUR/NZD OTC", "GBP/NZD OTC", "AUD/NZD OTC"], f = ["5 seconds", "10 seconds", "15 seconds", "20 seconds", "25 seconds", "30 seconds", "35 seconds", "40 seconds", "45 seconds", "50 seconds", "55 seconds", "60 seconds", "1 minute", "2 minutes", "3 minutes", "4 minutes", "5 minutes", "6 minutes", "7 minutes", "8 minutes", "9 minutes", "10 minutes", "11 minutes", "12 minutes", "13 minutes", "14 minutes", "15 minutes", "16 minutes", "17 minutes", "18 minutes", "19 minutes", "20 minutes", "21 minutes", "22 minutes", "23 minutes", "24 minutes", "25 minutes", "26 minutes", "27 minutes", "28 minutes", "29 minutes", "30 minutes", "31 minutes", "32 minutes", "33 minutes", "34 minutes", "35 minutes", "36 minutes", "37 minutes", "38 minutes", "39 minutes", "40 minutes", "41 minutes", "42 minutes", "43 minutes", "44 minutes", "45 minutes", "46 minutes", "47 minutes", "48 minutes", "49 minutes", "50 minutes", "51 minutes", "52 minutes", "53 minutes", "54 minutes", "55 minutes", "56 minutes", "57 minutes", "58 minutes", "59 minutes", "60 minutes"], m = async () => {
            i(!0), await new Promise(k => setTimeout(k, 2e3));
            const g = ["UP", "DOWN"],
                h = ["Double Bottom", "Head & Shoulders", "Ascending Triangle", "Bull Flag", "Bear Pennant"],
                p = ["Wait for rejection at support level and enter UP", "Follow the breakout momentum and enter DOWN", "Enter on RSI oversold bounce for UP direction", "Ride the bearish momentum for DOWN direction"],
                w = g[Math.floor(Math.random() * g.length)],
                S = 75 + Math.floor(Math.random() * 20),
                T = {
                    pair: e,
                    duration: n,
                    direction: w,
                    confidence: S,
                    strategy: p[Math.floor(Math.random() * p.length)],
                    analysis: `Strong ${w.toLowerCase()} momentum detected with ${S}% confidence. Technical indicators align for ${w.toLowerCase()}ward movement.`,
                    timeframe: n,
                    pattern: h[Math.floor(Math.random() * h.length)],
                    rsi: 30 + Math.floor(Math.random() * 40),
                    momentum: w === "UP" ? "Strong Bullish" : "Strong Bearish"
                };
            a(T), c(new Date), i(!1)
        }, x = () => {
            t(""), r(""), a(null), i(!1)
        }, y = g => g === "UP" ? "text-green-400" : "text-red-400", v = g => g === "UP" ? "border-green-500/50 glow-green" : "border-red-500/50 glow-red", j = g => g === "UP" ? l.jsx(Gt, {
            className: "w-8 h-8 sm:w-12 sm:h-12 text-green-400"
        }) : l.jsx(hu, {
            className: "w-8 h-8 sm:w-12 sm:h-12 text-red-400"
        });
        return l.jsxs("div", {
            className: "space-y-4 sm:space-y-6",
            children: [l.jsx(_.div, {
                className: "text-center mb-6 sm:mb-8 fade-in",
                children: l.jsxs("div", {
                    className: "flex items-center justify-center mb-4 mobile-flex",
                    children: [l.jsx("div", {
                        className: "mr-0 sm:mr-4 mb-4 sm:mb-0",
                        children: l.jsx(gt, {
                            size: "large",
                            isThinking: s
                        })
                    }), l.jsxs("div", {
                        className: "mobile-center",
                        children: [l.jsx("h1", {
                            className: "text-responsive-xl font-bold text-white",
                            children: "Binary Options Signals"
                        }), l.jsx("p", {
                            className: "text-gray-400 text-responsive-lg mt-2",
                            children: "Advanced neural network analysis for binary trading"
                        })]
                    })]
                })
            }), l.jsxs(_.div, {
                className: "glass-morphism-strong rounded-xl sm:rounded-2xl p-4 sm:p-8 glow-orange slide-up",
                children: [!e && l.jsxs("div", {
                    children: [l.jsxs("div", {
                        className: "text-center mb-4 sm:mb-6",
                        children: [l.jsx("h3", {
                            className: "text-lg sm:text-xl font-bold text-white mb-2",
                            children: "Step 1: Select Binary Pair"
                        }), l.jsx("p", {
                            className: "text-gray-400 text-sm sm:text-base",
                            children: "Choose your preferred binary trading pair"
                        })]
                    }), l.jsx("div", {
                        className: "mobile-grid",
                        children: d.map(g => l.jsx("button", {
                            onClick: () => t(g),
                            className: "p-3 sm:p-4 bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-orange-500/50 rounded-lg sm:rounded-xl text-gray-300 hover:text-white transition-all duration-200 text-xs sm:text-sm font-mono mobile-full-width",
                            children: g
                        }, g))
                    })]
                }), e && !n && l.jsxs("div", {
                    children: [l.jsxs("div", {
                        className: "text-center mb-4 sm:mb-6",
                        children: [l.jsxs("div", {
                            className: "flex items-center justify-center mb-4",
                            children: [l.jsx(Zs, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-green-400 mr-2"
                            }), l.jsx("span", {
                                className: "text-green-400 font-mono text-sm sm:text-base",
                                children: e
                            })]
                        }), l.jsx("h3", {
                            className: "text-lg sm:text-xl font-bold text-white mb-2",
                            children: "Step 2: Select Duration"
                        }), l.jsx("p", {
                            className: "text-gray-400 text-sm sm:text-base",
                            children: "Choose your trading timeframe"
                        })]
                    }), l.jsx("div", {
                        className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-h-96 overflow-y-auto",
                        children: f.map(g => l.jsx("button", {
                            onClick: () => r(g),
                            className: `p-3 sm:p-4 bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-green-500/50 rounded-lg text-gray-300 hover:text-white transition-all duration-200 font-mono text-xs sm:text-sm ${g.includes("seconds")?"border-orange-500/30 bg-orange-900/10":g.includes("minute")?"border-blue-500/30 bg-blue-900/10":""}`,
                            children: l.jsxs("div", {
                                className: "flex flex-col items-center",
                                children: [l.jsx(dn, {
                                    className: `w-3 h-3 sm:w-4 sm:h-4 mb-1 ${g.includes("seconds")?"text-orange-400":"text-green-400"}`
                                }), l.jsx("span", {
                                    className: "text-center leading-tight",
                                    children: g
                                })]
                            })
                        }, g))
                    }), l.jsxs("div", {
                        className: "mt-6 space-y-4",
                        children: [l.jsxs("div", {
                            children: [l.jsxs("h4", {
                                className: "text-sm font-bold text-orange-400 mb-2 flex items-center",
                                children: [l.jsx(dn, {
                                    className: "w-4 h-4 mr-2"
                                }), "Quick Select - Seconds"]
                            }), l.jsx("div", {
                                className: "flex flex-wrap gap-2",
                                children: ["5 seconds", "15 seconds", "30 seconds", "45 seconds", "60 seconds"].map(g => l.jsx("button", {
                                    onClick: () => r(g),
                                    className: "px-3 py-2 bg-orange-900/20 hover:bg-orange-800/30 border border-orange-500/50 rounded-lg text-orange-300 hover:text-orange-200 transition-all duration-200 font-mono text-xs",
                                    children: g
                                }, g))
                            })]
                        }), l.jsxs("div", {
                            children: [l.jsxs("h4", {
                                className: "text-sm font-bold text-green-400 mb-2 flex items-center",
                                children: [l.jsx(dn, {
                                    className: "w-4 h-4 mr-2"
                                }), "Quick Select - Minutes"]
                            }), l.jsx("div", {
                                className: "flex flex-wrap gap-2",
                                children: ["1 minute", "5 minutes", "15 minutes", "30 minutes", "45 minutes", "60 minutes"].map(g => l.jsx("button", {
                                    onClick: () => r(g),
                                    className: "px-3 py-2 bg-green-900/20 hover:bg-green-800/30 border border-green-500/50 rounded-lg text-green-300 hover:text-green-200 transition-all duration-200 font-mono text-xs",
                                    children: g
                                }, g))
                            })]
                        })]
                    }), l.jsxs("button", {
                        onClick: () => t(""),
                        className: "mt-4 sm:mt-6 px-4 sm:px-6 py-2 btn-secondary rounded-lg sm:rounded-xl text-xs sm:text-sm flex items-center space-x-2 mx-auto",
                        children: [l.jsx(Ir, {
                            className: "w-3 h-3 sm:w-4 sm:h-4"
                        }), l.jsx("span", {
                            children: "Change Pair"
                        })]
                    })]
                }), e && n && !o && !s && l.jsxs("div", {
                    className: "text-center",
                    children: [l.jsxs("div", {
                        className: "mb-4 sm:mb-6",
                        children: [l.jsxs("div", {
                            className: "flex items-center justify-center space-x-2 sm:space-x-4 mb-4 mobile-flex",
                            children: [l.jsxs("div", {
                                className: "flex items-center",
                                children: [l.jsx(Zs, {
                                    className: "w-3 h-3 sm:w-4 sm:h-4 text-green-400 mr-2"
                                }), l.jsx("span", {
                                    className: "text-green-400 font-mono text-xs sm:text-base",
                                    children: e
                                })]
                            }), l.jsxs("div", {
                                className: "flex items-center",
                                children: [l.jsx(Zs, {
                                    className: "w-3 h-3 sm:w-4 sm:h-4 text-green-400 mr-2"
                                }), l.jsx("span", {
                                    className: "text-green-400 font-mono text-xs sm:text-base",
                                    children: n
                                })]
                            })]
                        }), l.jsx("h3", {
                            className: "text-lg sm:text-xl font-bold text-white mb-2",
                            children: "Step 3: Generate Signal"
                        }), l.jsx("p", {
                            className: "text-gray-400 text-sm sm:text-base",
                            children: "Ready to analyze your binary option"
                        })]
                    }), l.jsx("button", {
                        onClick: m,
                        className: "responsive-button btn-primary rounded-lg sm:rounded-xl font-bold glow-orange-strong mobile-full-width",
                        children: l.jsxs("div", {
                            className: "flex items-center justify-center",
                            children: [l.jsx(or, {
                                className: "w-4 h-4 sm:w-6 sm:h-6 mr-2 sm:mr-3"
                            }), l.jsx("span", {
                                className: "text-sm sm:text-xl",
                                children: "GENERATE BINARY SIGNAL"
                            })]
                        })
                    }), l.jsxs("button", {
                        onClick: x,
                        className: "mt-3 sm:mt-4 px-4 sm:px-6 py-2 btn-secondary rounded-lg sm:rounded-xl text-xs sm:text-sm flex items-center space-x-2 mx-auto",
                        children: [l.jsx(Ir, {
                            className: "w-3 h-3 sm:w-4 sm:h-4"
                        }), l.jsx("span", {
                            children: "Reset Selection"
                        })]
                    })]
                })]
            }), l.jsx(wn, {
                mode: "wait",
                children: s ? l.jsx(_.div, {
                    className: "glass-morphism-strong rounded-xl sm:rounded-2xl p-8 sm:p-12 text-center glow-orange",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    children: l.jsxs("div", {
                        className: "flex flex-col items-center space-y-4 sm:space-y-6",
                        children: [l.jsx(gt, {
                            size: "large",
                            isThinking: !0
                        }), l.jsxs("div", {
                            className: "space-y-2 sm:space-y-4",
                            children: [l.jsx("h3", {
                                className: "text-xl sm:text-2xl font-bold text-white",
                                children: "Neural Network Processing"
                            }), l.jsxs("p", {
                                className: "text-gray-400 text-sm sm:text-lg",
                                children: ["Analyzing ", e, " binary patterns..."]
                            }), l.jsxs("div", {
                                className: "flex justify-center space-x-4 sm:space-x-8 text-xs sm:text-sm mobile-flex",
                                children: [l.jsx("span", {
                                    className: "text-primary",
                                    children: "◉ Direction Analysis"
                                }), l.jsx("span", {
                                    className: "text-green-400",
                                    children: "◉ Momentum Detection"
                                }), l.jsx("span", {
                                    className: "text-blue-400",
                                    children: "◉ Confidence Calculation"
                                })]
                            })]
                        })]
                    })
                }, "processing") : o ? l.jsxs(_.div, {
                    className: "space-y-4 sm:space-y-6",
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    children: [l.jsxs("div", {
                        className: `glass-morphism-strong rounded-xl sm:rounded-2xl p-4 sm:p-8 border-2 ${v(o.direction)}`,
                        children: [l.jsxs("div", {
                            className: "flex items-center justify-between mb-6 sm:mb-8 mobile-flex",
                            children: [l.jsxs("div", {
                                className: "flex items-center space-x-4 sm:space-x-6 mobile-center",
                                children: [l.jsx("div", {
                                    children: j(o.direction)
                                }), l.jsxs("div", {
                                    className: "mobile-center",
                                    children: [l.jsx("h2", {
                                        className: "text-2xl sm:text-3xl font-black text-white mb-2",
                                        children: o.pair
                                    }), l.jsxs("div", {
                                        className: "flex items-center space-x-2 sm:space-x-4 mobile-flex",
                                        children: [l.jsxs("span", {
                                            className: `text-lg sm:text-2xl font-bold ${y(o.direction)} flex items-center`,
                                            children: [o.direction === "UP" ? "📈" : "📉", " ", o.direction]
                                        }), l.jsx("span", {
                                            className: "text-gray-400 text-lg mobile-hidden",
                                            children: "•"
                                        }), l.jsx("span", {
                                            className: "text-gray-300 text-sm sm:text-lg font-semibold",
                                            children: o.pattern
                                        })]
                                    })]
                                })]
                            }), l.jsxs("div", {
                                className: "text-right mobile-center",
                                children: [l.jsxs("div", {
                                    className: `text-3xl sm:text-4xl font-black ${y(o.direction)}`,
                                    children: [o.confidence, "%"]
                                }), l.jsx("p", {
                                    className: "text-gray-400 text-sm sm:text-lg font-semibold",
                                    children: "Confidence"
                                }), l.jsx("div", {
                                    className: "w-24 sm:w-32 h-2 sm:h-3 bg-gray-700 rounded-full mt-2 sm:mt-3 overflow-hidden mx-auto",
                                    children: l.jsx("div", {
                                        className: "h-full confidence-bar",
                                        style: {
                                            width: `${o.confidence}%`
                                        }
                                    })
                                })]
                            })]
                        }), l.jsx("div", {
                            className: `p-4 sm:p-6 rounded-lg sm:rounded-xl mb-4 sm:mb-6 border-2 ${o.direction==="UP"?"bg-green-900/30 border-green-500/50":"bg-red-900/30 border-red-500/50"}`,
                            children: l.jsxs("div", {
                                className: "flex items-center space-x-3 sm:space-x-4",
                                children: [l.jsx(Bt, {
                                    className: `w-5 h-5 sm:w-6 sm:h-6 ${y(o.direction)}`
                                }), l.jsxs("div", {
                                    children: [l.jsxs("h3", {
                                        className: "text-lg sm:text-xl font-bold text-white",
                                        children: ["Binary Strategy: ", o.direction]
                                    }), l.jsx("p", {
                                        className: "text-gray-300 text-sm sm:text-base",
                                        children: o.strategy
                                    })]
                                })]
                            })
                        }), l.jsxs("div", {
                            className: "bg-gray-900/50 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-700",
                            children: [l.jsxs("div", {
                                className: "flex items-center mb-3 sm:mb-4",
                                children: [l.jsx(ir, {
                                    className: "w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3"
                                }), l.jsx("h4", {
                                    className: "text-white font-bold text-sm sm:text-lg",
                                    children: "AI Neural Analysis"
                                })]
                            }), l.jsx("p", {
                                className: "text-gray-300 text-sm sm:text-lg leading-relaxed",
                                children: o.analysis
                            })]
                        })]
                    }), l.jsxs("div", {
                        className: "mobile-grid",
                        children: [l.jsxs("div", {
                            className: "glass-morphism rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-gray-700",
                            children: [l.jsx(dn, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-primary mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1 text-xs sm:text-sm",
                                children: "Timeframe"
                            }), l.jsx("p", {
                                className: "text-primary font-mono text-sm sm:text-lg",
                                children: o.timeframe
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-gray-700",
                            children: [l.jsx(Sn, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-blue-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1 text-xs sm:text-sm",
                                children: "RSI"
                            }), l.jsx("p", {
                                className: "text-blue-400 font-mono text-sm sm:text-lg",
                                children: o.rsi
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-gray-700",
                            children: [l.jsx(Gt, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-green-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1 text-xs sm:text-sm",
                                children: "Momentum"
                            }), l.jsx("p", {
                                className: "text-green-400 font-semibold text-xs sm:text-sm",
                                children: o.momentum
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-gray-700",
                            children: [l.jsx(Bt, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-pink-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1 text-xs sm:text-sm",
                                children: "Pattern"
                            }), l.jsx("p", {
                                className: "text-pink-400 font-semibold text-xs sm:text-sm",
                                children: o.pattern
                            })]
                        })]
                    }), l.jsx("div", {
                        className: "text-center",
                        children: l.jsxs("button", {
                            onClick: x,
                            className: "px-6 sm:px-8 py-2 sm:py-3 btn-secondary rounded-lg sm:rounded-xl flex items-center space-x-2 mx-auto text-sm sm:text-base",
                            children: [l.jsx(Ir, {
                                className: "w-3 h-3 sm:w-4 sm:h-4"
                            }), l.jsx("span", {
                                children: "Generate New Signal"
                            })]
                        })
                    }), u && l.jsx("div", {
                        className: "text-center",
                        children: l.jsxs("p", {
                            className: "text-gray-500 text-xs sm:text-sm",
                            children: ["Signal generated at ", u.toLocaleTimeString()]
                        })
                    })]
                }, "signal") : l.jsxs(_.div, {
                    className: "glass-morphism-strong rounded-xl sm:rounded-2xl p-8 sm:p-12 text-center",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    children: [l.jsx("div", {
                        className: "mb-6 sm:mb-8",
                        children: l.jsx(gt, {
                            size: "large"
                        })
                    }), l.jsx("h3", {
                        className: "text-xl sm:text-2xl font-bold text-gray-400 mb-4",
                        children: "Neural Network Ready"
                    }), l.jsx("p", {
                        className: "text-gray-500 text-sm sm:text-lg mb-6 sm:mb-8",
                        children: "Select a binary pair and duration to generate advanced trading signals"
                    }), l.jsxs("div", {
                        className: "flex justify-center space-x-4 sm:space-x-8 text-xs sm:text-sm mobile-flex",
                        children: [l.jsxs("div", {
                            className: "flex items-center",
                            children: [l.jsx("div", {
                                className: "w-3 h-3 bg-green-400 rounded-full mr-2 pulse-subtle"
                            }), l.jsx("span", {
                                className: "text-gray-400",
                                children: "Binary Pair"
                            })]
                        }), l.jsxs("div", {
                            className: "flex items-center",
                            children: [l.jsx("div", {
                                className: "w-3 h-3 bg-primary rounded-full mr-2 pulse-subtle"
                            }), l.jsx("span", {
                                className: "text-gray-400",
                                children: "Duration"
                            })]
                        }), l.jsxs("div", {
                            className: "flex items-center",
                            children: [l.jsx("div", {
                                className: "w-3 h-3 bg-blue-400 rounded-full mr-2 pulse-subtle"
                            }), l.jsx("span", {
                                className: "text-gray-400",
                                children: "Neural Signal"
                            })]
                        })]
                    })]
                }, "standby")
            })]
        })
    },
    Nw = {
        BTC: "bitcoin",
        ETH: "ethereum",
        BNB: "binancecoin",
        ADA: "cardano",
        SOL: "solana",
        AVAX: "avalanche-2",
        DOT: "polkadot",
        LINK: "chainlink",
        UNI: "uniswap",
        MATIC: "matic-network",
        LTC: "litecoin",
        BCH: "bitcoin-cash",
        XRP: "ripple",
        DOGE: "dogecoin",
        SHIB: "shiba-inu",
        TRX: "tron",
        ATOM: "cosmos",
        FTM: "fantom",
        ALGO: "algorand",
        VET: "vechain"
    },
    jw = async e => {
        const t = Nw[e.toUpperCase()] || e.toLowerCase(),
            n = `https://api.coingecko.com/api/v3/simple/price?ids=${t}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true&include_last_updated_at=true`;
        try {
            const r = await fetch(n, {
                method: "GET",
                headers: {
                    Accept: "application/json"
                }
            });
            if (!r.ok) throw new Error(`CoinGecko API error: ${r.status} - ${r.statusText}`);
            const s = await r.json();
            if (!s[t]) throw new Error(`Cryptocurrency '${e}' not found. Please check the symbol and try again.`);
            const i = s[t];
            return {
                id: t,
                symbol: e.toUpperCase(),
                name: t.charAt(0).toUpperCase() + t.slice(1),
                current_price: i.usd || 0,
                price_change_24h: i.usd_24h_change || 0,
                price_change_percentage_24h: (i.usd_24h_change || 0) / (i.usd || 1) * 100,
                market_cap: i.usd_market_cap || 0,
                volume_24h: i.usd_24h_vol || 0,
                last_updated: new Date().toISOString()
            }
        } catch (r) {
            return console.error("Error fetching CoinGecko data:", r), console.warn("Falling back to mock data due to API error"), kw(e)
        }
    },
    kw = e => {
        const n = {
                BTC: 43250,
                ETH: 2650,
                BNB: 315,
                ADA: .52,
                SOL: 98.5,
                AVAX: 38.75,
                DOT: 7.25,
                LINK: 15.8,
                UNI: 6.45,
                MATIC: .85
            }[e.toUpperCase()] || 1,
            s = (Math.random() - .5) * .05 * 2,
            i = n * (1 + s),
            o = n * s;
        return {
            id: e.toLowerCase(),
            symbol: e.toUpperCase(),
            name: e.charAt(0).toUpperCase() + e.slice(1),
            current_price: parseFloat(i.toFixed(8)),
            price_change_24h: parseFloat(o.toFixed(8)),
            price_change_percentage_24h: parseFloat((s * 100).toFixed(2)),
            market_cap: i * 19e6,
            volume_24h: i * 5e5,
            last_updated: new Date().toISOString()
        }
    },
    Cw = (e, t = 50) => {
        const n = [];
        let r = e;
        for (let s = t - 1; s >= 0; s--) {
            const o = (Math.random() - .5) * .02 * 2;
            r = r * (1 + o * (s / t)), n.unshift(r)
        }
        return n
    },
    Pw = (e, t = 14) => {
        if (e.length < t + 1) return 50;
        let n = 0,
            r = 0;
        for (let a = 1; a <= t; a++) {
            const u = e[a] - e[a - 1];
            u > 0 ? n += u : r -= u
        }
        const s = n / t,
            i = r / t;
        return i === 0 ? 100 : 100 - 100 / (1 + s / i)
    },
    Ri = (e, t) => {
        if (e.length < t) return e[e.length - 1];
        const n = 2 / (t + 1);
        let r = e.slice(0, t).reduce((s, i) => s + i, 0) / t;
        for (let s = t; s < e.length; s++) r = e[s] * n + r * (1 - n);
        return r
    },
    Tw = e => {
        const t = Ri(e, 12),
            n = Ri(e, 26),
            r = t - n,
            s = r * .8,
            i = r - s;
        return {
            macd: r,
            signal: s,
            histogram: i
        }
    },
    Ew = e => {
        const t = Cw(e.current_price),
            n = e.current_price,
            r = Pw(t),
            s = Ri(t, 20),
            i = Ri(t, 50),
            o = Tw(t);
        let a = "HOLD",
            u = 50,
            c = "Neutral";
        const d = e.price_change_percentage_24h;
        r < 30 && d > -5 ? (a = "BUY", u = Math.min(95, 70 + (30 - r) * 2), c = "Bullish") : r > 70 && d < 5 ? (a = "SELL", u = Math.min(95, 70 + (r - 70) * 2), c = "Bearish") : r < 45 && s > i && o.macd > o.signal && d > 0 ? (a = "BUY", u = 65 + Math.random() * 15, c = "Bullish") : r > 55 && s < i && o.macd < o.signal && d < 0 ? (a = "SELL", u = 65 + Math.random() * 15, c = "Bearish") : Math.abs(d) < 2 && r > 40 && r < 60 && (a = "HOLD", u = 60 + Math.random() * 10, c = "Neutral");
        const f = Math.abs(d) / 100 || .02;
        let m = n,
            x, y;
        return a === "BUY" ? (x = n * (1 + f * 3), y = n * (1 - f * 1.5)) : a === "SELL" ? (x = n * (1 - f * 3), y = n * (1 + f * 1.5)) : (x = n * (1 + f), y = n * (1 - f)), {
            rsi: Math.round(r * 10) / 10,
            ema20: Math.round(s * 100) / 100,
            ema50: Math.round(i * 100) / 100,
            macd: o,
            signal: a,
            confidence: Math.round(u),
            entry: Math.round(m * 100) / 100,
            takeProfit: Math.round(x * 100) / 100,
            stopLoss: Math.round(y * 100) / 100,
            trend: c
        }
    },
    bw = () => {
        const {
            t: e,
            isRTL: t
        } = hs(), [n, r] = N.useState(""), [s, i] = N.useState(!1), [o, a] = N.useState(null), [u, c] = N.useState(null), [d, f] = N.useState(null), m = ["BTC", "ETH", "BNB", "ADA", "SOL", "AVAX", "DOT", "LINK", "UNI", "MATIC"], x = async p => {
            i(!0), f(null);
            try {
                if (!p || p.trim().length === 0) throw new Error("Please enter a valid cryptocurrency symbol");
                const w = await jw(p);
                if (!w || !w.current_price) throw new Error("No market data available for this symbol");
                await new Promise(T => setTimeout(T, 1500));
                const S = Ew(w);
                a({
                    analysis: S,
                    coinData: w
                }), c(new Date)
            } catch (w) {
                console.error("Analysis failed:", w);
                const S = w instanceof Error ? w.message : "Unknown error occurred";
                S.includes("Failed to fetch") || S.includes("NetworkError") ? f("Network connection issue. Using offline mode with simulated data.") : S.includes("API error: 400") ? f("Invalid symbol. Please enter a valid cryptocurrency symbol (e.g., BTC, ETH, ADA).") : S.includes("API error: 429") ? f("Too many requests. Please wait a moment and try again.") : S.includes("not found") ? f("Cryptocurrency not found. Please check the symbol and try again.") : f(`Analysis failed: ${S}`)
            } finally {
                i(!1)
            }
        }, y = async () => {
            if (!n.trim()) {
                f("Please enter a cryptocurrency symbol");
                return
            }
            await x(n)
        }, v = p => {
            r(p)
        }, j = p => {
            switch (p) {
                case "BUY":
                    return "text-green-400";
                case "SELL":
                    return "text-red-400";
                default:
                    return "text-blue-400"
            }
        }, g = p => {
            switch (p) {
                case "BUY":
                    return "border-green-500/50 glow-green";
                case "SELL":
                    return "border-red-500/50 glow-red";
                default:
                    return "border-blue-500/50 glow-blue"
            }
        }, h = p => {
            switch (p) {
                case "BUY":
                    return l.jsx(Gt, {
                        className: "w-8 h-8 sm:w-12 sm:h-12 text-green-400"
                    });
                case "SELL":
                    return l.jsx(hu, {
                        className: "w-8 h-8 sm:w-12 sm:h-12 text-red-400"
                    });
                default:
                    return l.jsx(Sn, {
                        className: "w-8 h-8 sm:w-12 sm:h-12 text-blue-400"
                    })
            }
        };
        return l.jsxs("div", {
            className: "space-y-4 sm:space-y-6",
            children: [l.jsx(_.div, {
                className: `text-center mb-6 sm:mb-8 fade-in ${t?"text-right":"text-left"}`,
                children: l.jsxs("div", {
                    className: `flex items-center justify-center mb-4 mobile-flex ${t?"flex-row-reverse":""}`,
                    children: [l.jsx("div", {
                        className: `mr-0 sm:mr-4 mb-4 sm:mb-0 ${t?"ml-0 sm:ml-4":""}`,
                        children: l.jsx(gt, {
                            size: "large",
                            isThinking: s
                        })
                    }), l.jsxs("div", {
                        className: "mobile-center",
                        children: [l.jsx("h1", {
                            className: "text-responsive-xl font-bold text-white",
                            children: "AI Market Scanner"
                        }), l.jsx("p", {
                            className: "text-gray-400 text-responsive-lg mt-2",
                            children: "Advanced neural network analysis for cryptocurrency markets"
                        })]
                    })]
                })
            }), l.jsxs(_.div, {
                className: "glass-morphism-strong rounded-xl sm:rounded-2xl p-4 sm:p-8 glow-orange slide-up",
                children: [l.jsxs("div", {
                    className: `flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6 mobile-flex ${t?"flex-row-reverse space-x-reverse":""}`,
                    children: [l.jsxs("div", {
                        className: "relative flex-1",
                        children: [l.jsx(yp, {
                            className: `absolute top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 ${t?"right-3 sm:right-4":"left-3 sm:left-4"}`
                        }), l.jsx("input", {
                            type: "text",
                            value: n,
                            onChange: p => r(p.target.value.toUpperCase()),
                            onKeyPress: p => p.key === "Enter" && y(),
                            placeholder: "Enter cryptocurrency symbol (e.g., BTC, ETH, ARB)",
                            className: `w-full py-3 sm:py-4 bg-gray-900 border border-gray-700 rounded-lg sm:rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 font-mono text-sm sm:text-lg ${t?"pr-10 sm:pr-12 pl-3 sm:pl-4 text-right":"pl-10 sm:pl-12 pr-3 sm:pr-4"}`,
                            dir: t ? "rtl" : "ltr"
                        })]
                    }), l.jsx("button", {
                        onClick: y,
                        disabled: !n.trim() || s,
                        className: `px-4 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold transition-all duration-200 flex items-center space-x-2 sm:space-x-3 mobile-full-width ${!n.trim()||s?"bg-gray-600 text-gray-400 cursor-not-allowed":"btn-primary glow-orange"} ${t?"flex-row-reverse space-x-reverse":""}`,
                        children: s ? l.jsxs(l.Fragment, {
                            children: [l.jsx("div", {
                                className: "w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                            }), l.jsx("span", {
                                className: "text-xs sm:text-base",
                                children: "Analyzing..."
                            })]
                        }) : l.jsxs(l.Fragment, {
                            children: [l.jsx(or, {
                                className: "w-4 h-4 sm:w-5 sm:h-5"
                            }), l.jsx("span", {
                                className: "text-xs sm:text-base",
                                children: "Analyze"
                            })]
                        })
                    })]
                }), l.jsxs("div", {
                    className: `flex flex-wrap gap-2 sm:gap-3 ${t?"flex-row-reverse":""}`,
                    children: [l.jsx("span", {
                        className: "text-gray-400 text-xs sm:text-sm font-semibold mr-2",
                        children: "Quick Select:"
                    }), m.map(p => l.jsx("button", {
                        onClick: () => v(p),
                        className: "px-3 sm:px-4 py-1 sm:py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg sm:rounded-xl transition-all duration-200 text-xs sm:text-sm font-mono border border-gray-600 hover:border-orange-500/50",
                        children: p
                    }, p))]
                })]
            }), l.jsx(wn, {
                children: d && l.jsx(_.div, {
                    className: "glass-morphism-strong rounded-lg sm:rounded-xl p-4 sm:p-6 border border-red-500/50 glow-red",
                    initial: {
                        opacity: 0,
                        scale: .9
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        scale: .9
                    },
                    children: l.jsxs("div", {
                        className: "flex items-center",
                        children: [l.jsx(gp, {
                            className: "w-5 h-5 sm:w-6 sm:h-6 text-red-400 mr-3"
                        }), l.jsx("p", {
                            className: "text-red-400 font-semibold text-sm sm:text-base",
                            children: d
                        })]
                    })
                })
            }), l.jsx(wn, {
                mode: "wait",
                children: s ? l.jsx(_.div, {
                    className: "glass-morphism-strong rounded-xl sm:rounded-2xl p-8 sm:p-12 text-center glow-orange",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    children: l.jsxs("div", {
                        className: "flex flex-col items-center space-y-4 sm:space-y-6",
                        children: [l.jsx(gt, {
                            size: "large",
                            isThinking: !0
                        }), l.jsxs("div", {
                            className: "space-y-2 sm:space-y-4",
                            children: [l.jsx("h3", {
                                className: "text-xl sm:text-2xl font-bold text-white",
                                children: "AI Neural Network Processing"
                            }), l.jsxs("p", {
                                className: "text-gray-400 text-sm sm:text-lg",
                                children: ["Analyzing ", n, " market data..."]
                            }), l.jsxs("div", {
                                className: `flex justify-center space-x-4 sm:space-x-8 text-xs sm:text-sm mobile-flex ${t?"flex-row-reverse space-x-reverse":""}`,
                                children: [l.jsx("span", {
                                    className: "text-primary",
                                    children: "◉ Technical Indicators"
                                }), l.jsx("span", {
                                    className: "text-green-400",
                                    children: "◉ Pattern Recognition"
                                }), l.jsx("span", {
                                    className: "text-blue-400",
                                    children: "◉ Risk Assessment"
                                })]
                            })]
                        })]
                    })
                }, "analyzing") : o ? l.jsxs(_.div, {
                    className: "space-y-4 sm:space-y-6",
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    children: [l.jsxs("div", {
                        className: `glass-morphism-strong rounded-xl sm:rounded-2xl p-4 sm:p-8 border-2 ${g(o.analysis.signal)}`,
                        children: [l.jsxs("div", {
                            className: `flex items-center justify-between mb-6 sm:mb-8 mobile-flex ${t?"flex-row-reverse":""}`,
                            children: [l.jsxs("div", {
                                className: `flex items-center space-x-4 sm:space-x-6 mobile-center ${t?"flex-row-reverse space-x-reverse":""}`,
                                children: [l.jsx("div", {
                                    children: h(o.analysis.signal)
                                }), l.jsxs("div", {
                                    className: "mobile-center",
                                    children: [l.jsx("h2", {
                                        className: "text-3xl sm:text-4xl font-black text-white mb-2",
                                        children: o.coinData.symbol
                                    }), l.jsxs("div", {
                                        className: `flex items-center space-x-2 sm:space-x-4 mobile-flex ${t?"flex-row-reverse space-x-reverse":""}`,
                                        children: [l.jsx("span", {
                                            className: `text-lg sm:text-2xl font-bold ${j(o.analysis.signal)}`,
                                            children: o.analysis.signal
                                        }), l.jsx("span", {
                                            className: "text-gray-400 text-lg mobile-hidden",
                                            children: "•"
                                        }), l.jsx("span", {
                                            className: "text-gray-300 text-sm sm:text-lg font-semibold",
                                            children: o.analysis.trend
                                        })]
                                    }), l.jsxs("div", {
                                        className: "mt-2",
                                        children: [l.jsxs("span", {
                                            className: "text-2xl font-bold text-white",
                                            children: ["$", o.coinData.current_price.toLocaleString()]
                                        }), l.jsxs("span", {
                                            className: `ml-2 text-sm font-semibold ${o.coinData.price_change_percentage_24h>=0?"text-green-400":"text-red-400"}`,
                                            children: [o.coinData.price_change_percentage_24h >= 0 ? "+" : "", o.coinData.price_change_percentage_24h.toFixed(2), "% (24h)"]
                                        })]
                                    })]
                                })]
                            }), l.jsxs("div", {
                                className: `text-right mobile-center ${t?"text-left":""}`,
                                children: [l.jsxs("div", {
                                    className: `text-4xl sm:text-5xl font-black ${j(o.analysis.signal)}`,
                                    children: [o.analysis.confidence, "%"]
                                }), l.jsx("p", {
                                    className: "text-gray-400 text-sm sm:text-lg font-semibold",
                                    children: "AI Confidence"
                                }), l.jsx("div", {
                                    className: "w-24 sm:w-32 h-2 sm:h-3 bg-gray-700 rounded-full mt-2 sm:mt-3 overflow-hidden mx-auto",
                                    children: l.jsx("div", {
                                        className: "h-full confidence-bar",
                                        style: {
                                            width: `${o.analysis.confidence}%`
                                        }
                                    })
                                })]
                            })]
                        }), l.jsx("div", {
                            className: `p-4 sm:p-6 rounded-lg sm:rounded-xl mb-4 sm:mb-6 border-2 ${o.analysis.signal==="BUY"?"bg-green-900/30 border-green-500/50":o.analysis.signal==="SELL"?"bg-red-900/30 border-red-500/50":"bg-blue-900/30 border-blue-500/50"}`,
                            children: l.jsxs("div", {
                                className: `flex items-center space-x-3 sm:space-x-4 ${t?"flex-row-reverse space-x-reverse":""}`,
                                children: [l.jsx(Bt, {
                                    className: `w-5 h-5 sm:w-6 sm:h-6 ${j(o.analysis.signal)}`
                                }), l.jsxs("div", {
                                    children: [l.jsxs("h3", {
                                        className: "text-lg sm:text-xl font-bold text-white",
                                        children: ["Recommendation: Enter ", o.analysis.signal]
                                    }), l.jsxs("p", {
                                        className: "text-gray-300 text-sm sm:text-base",
                                        children: ["RSI: ", o.analysis.rsi, " | Volume: $", o.coinData.volume_24h.toLocaleString()]
                                    })]
                                })]
                            })
                        })]
                    }), l.jsxs("div", {
                        className: "mobile-grid",
                        children: [l.jsxs("div", {
                            className: "glass-morphism-strong rounded-lg sm:rounded-xl p-4 sm:p-6 border border-blue-500/30 glow-blue",
                            children: [l.jsxs("div", {
                                className: `flex items-center mb-3 sm:mb-4 ${t?"flex-row-reverse":""}`,
                                children: [l.jsx(Bt, {
                                    className: `w-4 h-4 sm:w-5 sm:h-5 text-blue-400 ${t?"ml-2 sm:ml-3":"mr-2 sm:mr-3"}`
                                }), l.jsx("h4", {
                                    className: "text-white font-bold text-sm sm:text-base",
                                    children: "Entry Point"
                                })]
                            }), l.jsxs("p", {
                                className: "text-xl sm:text-2xl font-black text-blue-400 font-mono",
                                children: ["$", o.analysis.entry]
                            }), l.jsx("p", {
                                className: "text-gray-400 text-xs sm:text-sm mt-2",
                                children: "Optimal entry level"
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism-strong rounded-lg sm:rounded-xl p-4 sm:p-6 border border-green-500/30 glow-green",
                            children: [l.jsxs("div", {
                                className: `flex items-center mb-3 sm:mb-4 ${t?"flex-row-reverse":""}`,
                                children: [l.jsx(Li, {
                                    className: `w-4 h-4 sm:w-5 sm:h-5 text-green-400 ${t?"ml-2 sm:ml-3":"mr-2 sm:mr-3"}`
                                }), l.jsx("h4", {
                                    className: "text-white font-bold text-sm sm:text-base",
                                    children: "Take Profit"
                                })]
                            }), l.jsxs("p", {
                                className: "text-xl sm:text-2xl font-black text-green-400 font-mono",
                                children: ["$", o.analysis.takeProfit]
                            }), l.jsx("p", {
                                className: "text-gray-400 text-xs sm:text-sm mt-2",
                                children: "Target profit level"
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism-strong rounded-lg sm:rounded-xl p-4 sm:p-6 border border-red-500/30 glow-red",
                            children: [l.jsxs("div", {
                                className: `flex items-center mb-3 sm:mb-4 ${t?"flex-row-reverse":""}`,
                                children: [l.jsx(Di, {
                                    className: `w-4 h-4 sm:w-5 sm:h-5 text-red-400 ${t?"ml-2 sm:ml-3":"mr-2 sm:mr-3"}`
                                }), l.jsx("h4", {
                                    className: "text-white font-bold text-sm sm:text-base",
                                    children: "Stop Loss"
                                })]
                            }), l.jsxs("p", {
                                className: "text-xl sm:text-2xl font-black text-red-400 font-mono",
                                children: ["$", o.analysis.stopLoss]
                            }), l.jsx("p", {
                                className: "text-gray-400 text-xs sm:text-sm mt-2",
                                children: "Risk management level"
                            })]
                        })]
                    }), l.jsxs("div", {
                        className: "mobile-grid",
                        children: [l.jsxs("div", {
                            className: "glass-morphism rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-gray-700",
                            children: [l.jsx(Mi, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-primary mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1 text-xs sm:text-sm",
                                children: "RSI"
                            }), l.jsx("p", {
                                className: "text-primary font-mono text-sm sm:text-lg",
                                children: o.analysis.rsi
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-gray-700",
                            children: [l.jsx(Sn, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-blue-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1 text-xs sm:text-sm",
                                children: "EMA20"
                            }), l.jsxs("p", {
                                className: "text-blue-400 font-mono text-sm sm:text-lg",
                                children: ["$", o.analysis.ema20]
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-gray-700",
                            children: [l.jsx(Gt, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-green-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1 text-xs sm:text-sm",
                                children: "EMA50"
                            }), l.jsxs("p", {
                                className: "text-green-400 font-mono text-sm sm:text-lg",
                                children: ["$", o.analysis.ema50]
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-gray-700",
                            children: [l.jsx(Bt, {
                                className: "w-4 h-4 sm:w-5 sm:h-5 text-pink-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1 text-xs sm:text-sm",
                                children: "Market Cap"
                            }), l.jsxs("p", {
                                className: "text-pink-400 font-mono text-xs sm:text-sm",
                                children: ["$", (o.coinData.market_cap / 1e9).toFixed(1), "B"]
                            })]
                        })]
                    }), u && l.jsx("div", {
                        className: "text-center",
                        children: l.jsxs("p", {
                            className: "text-gray-500 text-xs sm:text-sm",
                            children: ["Analysis completed at ", u.toLocaleTimeString()]
                        })
                    })]
                }, "results") : l.jsxs(_.div, {
                    className: "glass-morphism-strong rounded-xl sm:rounded-2xl p-8 sm:p-12 text-center",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    children: [l.jsx("div", {
                        className: "mb-6 sm:mb-8",
                        children: l.jsx(gt, {
                            size: "large"
                        })
                    }), l.jsx("h3", {
                        className: "text-xl sm:text-2xl font-bold text-gray-400 mb-4",
                        children: "AI Ready for Analysis"
                    }), l.jsx("p", {
                        className: "text-gray-500 text-sm sm:text-lg mb-6 sm:mb-8",
                        children: "Enter a cryptocurrency symbol above to begin advanced neural network market analysis"
                    }), l.jsxs("div", {
                        className: `flex justify-center space-x-4 sm:space-x-8 text-xs sm:text-sm mobile-flex ${t?"flex-row-reverse space-x-reverse":""}`,
                        children: [l.jsxs("div", {
                            className: "flex items-center",
                            children: [l.jsx("div", {
                                className: "w-3 h-3 bg-primary rounded-full mr-2 pulse-subtle"
                            }), l.jsx("span", {
                                className: "text-gray-400",
                                children: "Pattern Recognition"
                            })]
                        }), l.jsxs("div", {
                            className: "flex items-center",
                            children: [l.jsx("div", {
                                className: "w-3 h-3 bg-blue-400 rounded-full mr-2 pulse-subtle"
                            }), l.jsx("span", {
                                className: "text-gray-400",
                                children: "Risk Assessment"
                            })]
                        }), l.jsxs("div", {
                            className: "flex items-center",
                            children: [l.jsx("div", {
                                className: "w-3 h-3 bg-green-400 rounded-full mr-2 pulse-subtle"
                            }), l.jsx("span", {
                                className: "text-gray-400",
                                children: "Live Binance Data"
                            })]
                        })]
                    })]
                }, "empty")
            })]
        })
    },
    Aw = () => {
        const [e, t] = N.useState(""), [n, r] = N.useState(""), [s, i] = N.useState(!1), [o, a] = N.useState(null), [u, c] = N.useState(null), d = {
            "Forex Pairs": ["EUR/USD", "GBP/USD", "USD/JPY", "USD/CHF", "AUD/USD", "USD/CAD", "NZD/USD", "EUR/GBP", "EUR/JPY", "GBP/JPY", "AUD/JPY", "CHF/JPY", "EUR/CHF", "GBP/CHF", "AUD/CHF", "EUR/AUD", "GBP/AUD", "EUR/CAD"],
            Commodities: ["Gold (XAU/USD)", "Silver (XAG/USD)", "Oil (WTI)", "Oil (Brent)", "Natural Gas", "Copper", "Platinum", "Palladium"],
            Indices: ["S&P 500", "NASDAQ 100", "Dow Jones", "FTSE 100", "DAX 30", "Nikkei 225", "ASX 200", "CAC 40", "IBEX 35"],
            Stocks: ["AAPL", "TSLA", "GOOGL", "MSFT", "AMZN", "META", "NVDA", "NFLX", "AMD", "BABA", "JPM", "BAC", "WMT", "JNJ", "V", "MA"]
        }, f = Object.values(d).flat(), m = n ? f.filter(h => h.toLowerCase().includes(n.toLowerCase())) : f, x = async () => {
            i(!0), await new Promise(et => setTimeout(et, 2e3));
            const h = ["BUY", "SELL", "WAIT"],
                p = ["Double Bottom", "Head & Shoulders", "Ascending Triangle", "Bull Flag", "Bear Pennant"],
                w = ["Low", "Medium", "High"],
                S = ["H1", "H4", "D1"],
                T = h[Math.floor(Math.random() * h.length)],
                k = e.includes("JPY") ? 110 + Math.random() * 40 : 1.085 + (Math.random() - .5) * .2,
                C = 75 + Math.floor(Math.random() * 20);
            let A, M, K, J, ae;
            T === "BUY" ? (A = parseFloat(k.toFixed(5)), M = parseFloat((k * 1.015).toFixed(5)), K = parseFloat((k * .995).toFixed(5)), J = `Strong bullish momentum detected on ${e} with ${C}% confidence. Multiple technical indicators align for upward movement.`) : T === "SELL" ? (A = parseFloat(k.toFixed(5)), M = parseFloat((k * .985).toFixed(5)), K = parseFloat((k * 1.005).toFixed(5)), J = `Bearish pressure building on ${e} with ${C}% confidence. Technical indicators suggest downward momentum.`) : (A = parseFloat(k.toFixed(5)), M = parseFloat((k * 1.01).toFixed(5)), K = parseFloat((k * .99).toFixed(5)), ae = `Wait until price reaches ${(k*1.02).toFixed(5)} resistance level for better entry opportunity`, J = `Market showing consolidation patterns on ${e} with ${C}% confidence. Mixed signals suggest waiting for clearer directional bias.`);
            const re = {
                asset: e,
                signal: T,
                entryPrice: A,
                takeProfit: M,
                stopLoss: K,
                confidence: C,
                timeframe: S[Math.floor(Math.random() * S.length)],
                analysis: J,
                rsi: 30 + Math.floor(Math.random() * 40),
                ema20: parseFloat((k * (.998 + Math.random() * .004)).toFixed(5)),
                ema50: parseFloat((k * (.996 + Math.random() * .008)).toFixed(5)),
                pattern: p[Math.floor(Math.random() * p.length)],
                risk: w[Math.floor(Math.random() * w.length)],
                waitCondition: ae
            };
            a(re), c(new Date), i(!1)
        }, y = () => {
            t(""), r(""), a(null), i(!1)
        }, v = h => {
            switch (h) {
                case "BUY":
                    return "text-green-400";
                case "SELL":
                    return "text-red-400";
                case "WAIT":
                    return "text-yellow-400";
                default:
                    return "text-blue-400"
            }
        }, j = h => {
            switch (h) {
                case "BUY":
                    return "border-green-500/50 glow-green";
                case "SELL":
                    return "border-red-500/50 glow-red";
                case "WAIT":
                    return "border-yellow-500/50";
                default:
                    return "border-blue-500/50 glow-blue"
            }
        }, g = h => {
            switch (h) {
                case "BUY":
                    return l.jsx(Gt, {
                        className: "w-12 h-12 text-green-400"
                    });
                case "SELL":
                    return l.jsx(hu, {
                        className: "w-12 h-12 text-red-400"
                    });
                case "WAIT":
                    return l.jsx(dn, {
                        className: "w-12 h-12 text-yellow-400"
                    });
                default:
                    return l.jsx(Sn, {
                        className: "w-12 h-12 text-blue-400"
                    })
            }
        };
        return l.jsxs("div", {
            className: "space-y-6",
            children: [l.jsx(_.div, {
                className: "text-center mb-8 fade-in",
                children: l.jsxs("div", {
                    className: "flex items-center justify-center mb-4",
                    children: [l.jsx("div", {
                        className: "mr-4",
                        children: l.jsx(gt, {
                            size: "large",
                            isThinking: s
                        })
                    }), l.jsxs("div", {
                        children: [l.jsx("h1", {
                            className: "text-3xl font-bold text-white",
                            children: "Forex Trading Signals"
                        }), l.jsx("p", {
                            className: "text-gray-400 text-lg mt-2",
                            children: "Professional forex analysis with precise entry and exit points"
                        })]
                    })]
                })
            }), !e && l.jsxs(_.div, {
                className: "glass-morphism-strong rounded-2xl p-8 glow-orange slide-up",
                children: [l.jsxs("div", {
                    className: "text-center mb-6",
                    children: [l.jsx("h3", {
                        className: "text-xl font-bold text-white mb-2",
                        children: "Select Trading Asset"
                    }), l.jsx("p", {
                        className: "text-gray-400",
                        children: "Choose from forex pairs, commodities, indices, or stocks"
                    })]
                }), l.jsxs("div", {
                    className: "relative mb-6",
                    children: [l.jsx(yp, {
                        className: "absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                    }), l.jsx("input", {
                        type: "text",
                        value: n,
                        onChange: h => r(h.target.value),
                        placeholder: "Search assets (e.g., EUR/USD, Gold, AAPL)...",
                        className: "w-full pl-12 pr-4 py-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 font-mono text-lg"
                    })]
                }), n ? l.jsx("div", {
                    className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3",
                    children: m.map(h => l.jsx("button", {
                        onClick: () => t(h),
                        className: "p-3 bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-orange-500/50 rounded-xl text-gray-300 hover:text-white transition-all duration-200 text-sm font-mono",
                        children: h
                    }, h))
                }) : l.jsx("div", {
                    className: "space-y-6",
                    children: Object.entries(d).map(([h, p]) => l.jsxs("div", {
                        children: [l.jsx("h4", {
                            className: "text-lg font-bold text-primary mb-3",
                            children: h
                        }), l.jsx("div", {
                            className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3",
                            children: p.map(w => l.jsx("button", {
                                onClick: () => t(w),
                                className: "p-3 bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-orange-500/50 rounded-xl text-gray-300 hover:text-white transition-all duration-200 text-sm font-mono",
                                children: w
                            }, w))
                        })]
                    }, h))
                })]
            }), e && !o && !s && l.jsxs(_.div, {
                className: "glass-morphism-strong rounded-2xl p-8 text-center glow-orange slide-up",
                children: [l.jsxs("div", {
                    className: "mb-6",
                    children: [l.jsxs("div", {
                        className: "flex items-center justify-center mb-4",
                        children: [l.jsx(Zs, {
                            className: "w-5 h-5 text-green-400 mr-2"
                        }), l.jsx("span", {
                            className: "text-green-400 font-mono text-xl",
                            children: e
                        })]
                    }), l.jsx("h3", {
                        className: "text-xl font-bold text-white mb-2",
                        children: "Ready to Analyze"
                    }), l.jsxs("p", {
                        className: "text-gray-400",
                        children: ["Generate professional trading signal for ", e]
                    })]
                }), l.jsx("button", {
                    onClick: x,
                    className: "btn-primary px-12 py-6 rounded-xl font-bold text-xl glow-orange-strong",
                    children: l.jsxs("div", {
                        className: "flex items-center justify-center",
                        children: [l.jsx(or, {
                            className: "w-6 h-6 mr-3"
                        }), l.jsx("span", {
                            children: "GENERATE FOREX SIGNAL"
                        })]
                    })
                }), l.jsxs("button", {
                    onClick: y,
                    className: "mt-4 btn-secondary px-6 py-2 rounded-xl text-sm flex items-center space-x-2 mx-auto",
                    children: [l.jsx(Ir, {
                        className: "w-4 h-4"
                    }), l.jsx("span", {
                        children: "Change Asset"
                    })]
                })]
            }), l.jsx(wn, {
                mode: "wait",
                children: s ? l.jsx(_.div, {
                    className: "glass-morphism-strong rounded-2xl p-12 text-center glow-orange",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    children: l.jsxs("div", {
                        className: "flex flex-col items-center space-y-6",
                        children: [l.jsx(gt, {
                            size: "large",
                            isThinking: !0
                        }), l.jsxs("div", {
                            className: "space-y-4",
                            children: [l.jsx("h3", {
                                className: "text-2xl font-bold text-white",
                                children: "Forex Neural Analysis"
                            }), l.jsxs("p", {
                                className: "text-gray-400 text-lg",
                                children: ["Analyzing ", e, " market data..."]
                            }), l.jsxs("div", {
                                className: "flex justify-center space-x-8 text-sm",
                                children: [l.jsx("span", {
                                    className: "text-primary",
                                    children: "◉ Price Action Analysis"
                                }), l.jsx("span", {
                                    className: "text-green-400",
                                    children: "◉ Risk/Reward Calculation"
                                }), l.jsx("span", {
                                    className: "text-blue-400",
                                    children: "◉ Entry/Exit Optimization"
                                })]
                            })]
                        })]
                    })
                }, "processing") : o ? l.jsxs(_.div, {
                    className: "space-y-6",
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    children: [l.jsxs("div", {
                        className: `glass-morphism-strong rounded-2xl p-8 border-2 ${j(o.signal)}`,
                        children: [l.jsxs("div", {
                            className: "flex items-center justify-between mb-8",
                            children: [l.jsxs("div", {
                                className: "flex items-center space-x-6",
                                children: [l.jsx("div", {
                                    children: g(o.signal)
                                }), l.jsxs("div", {
                                    children: [l.jsx("h2", {
                                        className: "text-4xl font-black text-white mb-2",
                                        children: o.asset
                                    }), l.jsxs("div", {
                                        className: "flex items-center space-x-4",
                                        children: [l.jsx("span", {
                                            className: `text-2xl font-bold ${v(o.signal)}`,
                                            children: o.signal
                                        }), l.jsx("span", {
                                            className: "text-gray-400 text-lg",
                                            children: "•"
                                        }), l.jsx("span", {
                                            className: "text-gray-300 text-lg font-semibold",
                                            children: o.pattern
                                        })]
                                    })]
                                })]
                            }), l.jsxs("div", {
                                className: "text-right",
                                children: [l.jsxs("div", {
                                    className: `text-5xl font-black ${v(o.signal)}`,
                                    children: [o.confidence, "%"]
                                }), l.jsx("p", {
                                    className: "text-gray-400 text-lg font-semibold",
                                    children: "Confidence"
                                }), l.jsx("div", {
                                    className: "w-32 h-3 bg-gray-700 rounded-full mt-3 overflow-hidden",
                                    children: l.jsx("div", {
                                        className: "h-full confidence-bar",
                                        style: {
                                            width: `${o.confidence}%`
                                        }
                                    })
                                })]
                            })]
                        }), o.signal === "WAIT" && o.waitCondition && l.jsx("div", {
                            className: "p-6 rounded-xl mb-6 border-2 bg-yellow-900/30 border-yellow-500/50",
                            children: l.jsxs("div", {
                                className: "flex items-center space-x-4",
                                children: [l.jsx(dn, {
                                    className: "w-6 h-6 text-yellow-400"
                                }), l.jsxs("div", {
                                    children: [l.jsx("h3", {
                                        className: "text-xl font-bold text-white",
                                        children: "Wait Condition"
                                    }), l.jsx("p", {
                                        className: "text-gray-300",
                                        children: o.waitCondition
                                    })]
                                })]
                            })
                        }), l.jsxs("div", {
                            className: "bg-gray-900/50 rounded-xl p-6 border border-gray-700 mb-6",
                            children: [l.jsxs("div", {
                                className: "flex items-center mb-4",
                                children: [l.jsx(ir, {
                                    className: "w-5 h-5 text-primary mr-3"
                                }), l.jsx("h4", {
                                    className: "text-white font-bold text-lg",
                                    children: "Professional Forex Analysis"
                                })]
                            }), l.jsx("p", {
                                className: "text-gray-300 text-lg leading-relaxed",
                                children: o.analysis
                            })]
                        })]
                    }), o.signal !== "WAIT" && l.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                        children: [l.jsxs("div", {
                            className: "glass-morphism-strong rounded-xl p-6 border border-blue-500/30 glow-blue",
                            children: [l.jsxs("div", {
                                className: "flex items-center mb-4",
                                children: [l.jsx(Bt, {
                                    className: "w-5 h-5 text-blue-400 mr-3"
                                }), l.jsx("h4", {
                                    className: "text-white font-bold",
                                    children: "Entry Price"
                                })]
                            }), l.jsx("p", {
                                className: "text-2xl font-black text-blue-400 font-mono",
                                children: o.entryPrice
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm mt-2",
                                children: "Optimal entry level"
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism-strong rounded-xl p-6 border border-green-500/30 glow-green",
                            children: [l.jsxs("div", {
                                className: "flex items-center mb-4",
                                children: [l.jsx(Li, {
                                    className: "w-5 h-5 text-green-400 mr-3"
                                }), l.jsx("h4", {
                                    className: "text-white font-bold",
                                    children: "Take Profit"
                                })]
                            }), l.jsx("p", {
                                className: "text-2xl font-black text-green-400 font-mono",
                                children: o.takeProfit
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm mt-2",
                                children: "Target profit level"
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism-strong rounded-xl p-6 border border-red-500/30 glow-red",
                            children: [l.jsxs("div", {
                                className: "flex items-center mb-4",
                                children: [l.jsx(Di, {
                                    className: "w-5 h-5 text-red-400 mr-3"
                                }), l.jsx("h4", {
                                    className: "text-white font-bold",
                                    children: "Stop Loss"
                                })]
                            }), l.jsx("p", {
                                className: "text-2xl font-black text-red-400 font-mono",
                                children: o.stopLoss
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm mt-2",
                                children: "Risk management level"
                            })]
                        })]
                    }), l.jsxs("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                        children: [l.jsxs("div", {
                            className: "glass-morphism rounded-xl p-4 text-center border border-gray-700",
                            children: [l.jsx(dn, {
                                className: "w-5 h-5 text-primary mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1",
                                children: "Timeframe"
                            }), l.jsx("p", {
                                className: "text-primary font-mono text-lg",
                                children: o.timeframe
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-xl p-4 text-center border border-gray-700",
                            children: [l.jsx(Sn, {
                                className: "w-5 h-5 text-blue-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1",
                                children: "RSI"
                            }), l.jsx("p", {
                                className: "text-blue-400 font-mono text-lg",
                                children: o.rsi
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-xl p-4 text-center border border-gray-700",
                            children: [l.jsx(Mi, {
                                className: "w-5 h-5 text-green-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1",
                                children: "EMA20"
                            }), l.jsx("p", {
                                className: "text-green-400 font-mono text-sm",
                                children: o.ema20
                            })]
                        }), l.jsxs("div", {
                            className: "glass-morphism rounded-xl p-4 text-center border border-gray-700",
                            children: [l.jsx(Bt, {
                                className: "w-5 h-5 text-pink-400 mx-auto mb-2"
                            }), l.jsx("h4", {
                                className: "text-white font-bold mb-1",
                                children: "Risk"
                            }), l.jsx("p", {
                                className: `font-semibold ${o.risk==="Low"?"text-green-400":o.risk==="Medium"?"text-yellow-400":"text-red-400"}`,
                                children: o.risk
                            })]
                        })]
                    }), l.jsx("div", {
                        className: "text-center",
                        children: l.jsxs("button", {
                            onClick: y,
                            className: "btn-secondary px-6 py-3 rounded-xl flex items-center space-x-2 mx-auto",
                            children: [l.jsx(Ir, {
                                className: "w-4 h-4"
                            }), l.jsx("span", {
                                children: "Generate New Signal"
                            })]
                        })
                    }), u && l.jsx("div", {
                        className: "text-center",
                        children: l.jsxs("p", {
                            className: "text-gray-500 text-sm",
                            children: ["Signal generated at ", u.toLocaleTimeString()]
                        })
                    })]
                }, "signal") : null
            })]
        })
    },
    Mw = () => {
        const [e, t] = N.useState(""), [n, r] = N.useState("Binary"), [s, i] = N.useState(""), [o, a] = N.useState(null), [u, c] = N.useState(!1), d = async () => {
            if (!e || !s) return;
            c(!0), await new Promise(w => setTimeout(w, 1500));
            const m = parseFloat(e),
                x = parseFloat(s);
            let y, v, j, g, h, p;
            switch (n) {
                case "Binary":
                    g = m * x / 100, v = Math.min(g, m * .05), j = Math.floor(10 / (x / 2)), y = v, h = m * .2, p = m * .1;
                    break;
                case "Forex":
                    g = m * x / 100, y = g / 100, v = g, j = Math.floor(5 / (x / 3)), h = m * .15, p = m * .08;
                    break;
                case "Futures":
                    g = m * x / 100, y = Math.floor(g / 50), v = g, j = Math.floor(3 / (x / 4)), h = m * .25, p = m * .12;
                    break
            }
            a({
                maxLotSize: Math.round(y * 100) / 100,
                recommendedEntry: Math.round(v * 100) / 100,
                tradesPerDay: Math.max(1, j),
                riskPerTrade: Math.round(g * 100) / 100,
                maxDrawdown: Math.round(h * 100) / 100,
                profitTarget: Math.round(p * 100) / 100
            }), c(!1)
        }, f = () => {
            t(""), i(""), a(null)
        };
        return l.jsxs("div", {
            className: "space-y-6",
            children: [l.jsx(_.div, {
                className: "text-center mb-8 fade-in",
                children: l.jsxs("div", {
                    className: "flex items-center justify-center mb-4",
                    children: [l.jsx("div", {
                        className: "mr-4",
                        children: l.jsx(gt, {
                            size: "large",
                            isThinking: u
                        })
                    }), l.jsxs("div", {
                        children: [l.jsx("h1", {
                            className: "text-3xl font-bold text-white",
                            children: "Risk Management Calculator"
                        }), l.jsx("p", {
                            className: "text-gray-400 text-lg mt-2",
                            children: "AI-powered position sizing and risk assessment"
                        })]
                    })]
                })
            }), l.jsxs(_.div, {
                className: "glass-morphism-strong rounded-2xl p-8 glow-orange slide-up",
                children: [l.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                    children: [l.jsxs("div", {
                        children: [l.jsxs("label", {
                            className: "block text-white font-bold mb-3 flex items-center",
                            children: [l.jsx(Li, {
                                className: "w-5 h-5 text-primary mr-2"
                            }), "Total Capital"]
                        }), l.jsx("input", {
                            type: "number",
                            value: e,
                            onChange: m => t(m.target.value),
                            placeholder: "Enter your capital...",
                            className: "w-full p-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 font-mono text-lg"
                        })]
                    }), l.jsxs("div", {
                        children: [l.jsxs("label", {
                            className: "block text-white font-bold mb-3 flex items-center",
                            children: [l.jsx(Mi, {
                                className: "w-5 h-5 text-blue-400 mr-2"
                            }), "Asset Type"]
                        }), l.jsxs("select", {
                            value: n,
                            onChange: m => r(m.target.value),
                            className: "w-full p-4 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 font-mono text-lg",
                            children: [l.jsx("option", {
                                value: "Binary",
                                children: "Binary Options"
                            }), l.jsx("option", {
                                value: "Forex",
                                children: "Forex"
                            }), l.jsx("option", {
                                value: "Futures",
                                children: "Futures"
                            })]
                        })]
                    }), l.jsxs("div", {
                        children: [l.jsxs("label", {
                            className: "block text-white font-bold mb-3 flex items-center",
                            children: [l.jsx(Di, {
                                className: "w-5 h-5 text-green-400 mr-2"
                            }), "Risk Preference (%)"]
                        }), l.jsx("input", {
                            type: "number",
                            value: s,
                            onChange: m => i(m.target.value),
                            placeholder: "1-10%",
                            min: "1",
                            max: "10",
                            className: "w-full p-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 font-mono text-lg"
                        })]
                    })]
                }), l.jsx("div", {
                    className: "mt-8 text-center",
                    children: l.jsx("button", {
                        onClick: d,
                        disabled: !e || !s || u,
                        className: `px-12 py-4 rounded-xl font-bold transition-all duration-200 ${e&&s&&!u?"btn-primary glow-orange-strong":"bg-gray-600 text-gray-400 cursor-not-allowed"}`,
                        children: u ? l.jsxs("div", {
                            className: "flex items-center justify-center",
                            children: [l.jsx("div", {
                                className: "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"
                            }), l.jsx("span", {
                                children: "CALCULATING..."
                            })]
                        }) : l.jsxs("div", {
                            className: "flex items-center justify-center",
                            children: [l.jsx(Zl, {
                                className: "w-5 h-5 mr-3"
                            }), l.jsx("span", {
                                children: "CALCULATE RISK"
                            })]
                        })
                    })
                })]
            }), o && l.jsxs(_.div, {
                className: "space-y-6 fade-in",
                children: [l.jsxs("div", {
                    className: "glass-morphism-strong rounded-2xl p-8 border border-green-500/30 glow-green",
                    children: [l.jsxs("div", {
                        className: "text-center mb-8",
                        children: [l.jsx("h2", {
                            className: "text-2xl font-bold text-white mb-2",
                            children: "Risk Management Results"
                        }), l.jsxs("p", {
                            className: "text-gray-400",
                            children: ["Optimized for ", n, " trading with ", s, "% risk preference"]
                        })]
                    }), l.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                        children: [l.jsxs("div", {
                            className: "bg-gray-900/50 rounded-xl p-6 border border-blue-500/30",
                            children: [l.jsxs("div", {
                                className: "flex items-center mb-4",
                                children: [l.jsx(Bt, {
                                    className: "w-5 h-5 text-blue-400 mr-3"
                                }), l.jsx("h4", {
                                    className: "text-white font-bold",
                                    children: "Max Position Size"
                                })]
                            }), l.jsx("p", {
                                className: "text-2xl font-black text-blue-400 font-mono",
                                children: n === "Forex" ? `${o.maxLotSize} lots` : `$${o.maxLotSize}`
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm mt-2",
                                children: "Per single trade"
                            })]
                        }), l.jsxs("div", {
                            className: "bg-gray-900/50 rounded-xl p-6 border border-green-500/30",
                            children: [l.jsxs("div", {
                                className: "flex items-center mb-4",
                                children: [l.jsx(Li, {
                                    className: "w-5 h-5 text-green-400 mr-3"
                                }), l.jsx("h4", {
                                    className: "text-white font-bold",
                                    children: "Recommended Entry"
                                })]
                            }), l.jsxs("p", {
                                className: "text-2xl font-black text-green-400 font-mono",
                                children: ["$", o.recommendedEntry]
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm mt-2",
                                children: "Safe entry amount"
                            })]
                        }), l.jsxs("div", {
                            className: "bg-gray-900/50 rounded-xl p-6 border border-purple-500/30",
                            children: [l.jsxs("div", {
                                className: "flex items-center mb-4",
                                children: [l.jsx(Sn, {
                                    className: "w-5 h-5 text-purple-400 mr-3"
                                }), l.jsx("h4", {
                                    className: "text-white font-bold",
                                    children: "Max Trades/Day"
                                })]
                            }), l.jsx("p", {
                                className: "text-2xl font-black text-purple-400 font-mono",
                                children: o.tradesPerDay
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm mt-2",
                                children: "Recommended limit"
                            })]
                        })]
                    })]
                }), l.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                    children: [l.jsxs("div", {
                        className: "glass-morphism rounded-xl p-6 border border-red-500/30",
                        children: [l.jsxs("div", {
                            className: "flex items-center mb-4",
                            children: [l.jsx(Di, {
                                className: "w-5 h-5 text-red-400 mr-3"
                            }), l.jsx("h4", {
                                className: "text-white font-bold",
                                children: "Max Drawdown"
                            })]
                        }), l.jsxs("p", {
                            className: "text-xl font-black text-red-400 font-mono",
                            children: ["$", o.maxDrawdown]
                        }), l.jsx("p", {
                            className: "text-gray-400 text-sm mt-2",
                            children: "Risk limit"
                        })]
                    }), l.jsxs("div", {
                        className: "glass-morphism rounded-xl p-6 border border-primary/30",
                        children: [l.jsxs("div", {
                            className: "flex items-center mb-4",
                            children: [l.jsx(Gt, {
                                className: "w-5 h-5 text-primary mr-3"
                            }), l.jsx("h4", {
                                className: "text-white font-bold",
                                children: "Monthly Target"
                            })]
                        }), l.jsxs("p", {
                            className: "text-xl font-black text-primary font-mono",
                            children: ["$", o.profitTarget]
                        }), l.jsx("p", {
                            className: "text-gray-400 text-sm mt-2",
                            children: "Profit goal"
                        })]
                    }), l.jsxs("div", {
                        className: "glass-morphism rounded-xl p-6 border border-yellow-500/30",
                        children: [l.jsxs("div", {
                            className: "flex items-center mb-4",
                            children: [l.jsx(Mi, {
                                className: "w-5 h-5 text-yellow-400 mr-3"
                            }), l.jsx("h4", {
                                className: "text-white font-bold",
                                children: "Risk Per Trade"
                            })]
                        }), l.jsxs("p", {
                            className: "text-xl font-black text-yellow-400 font-mono",
                            children: ["$", o.riskPerTrade]
                        }), l.jsxs("p", {
                            className: "text-gray-400 text-sm mt-2",
                            children: [s, "% of capital"]
                        })]
                    })]
                }), l.jsx("div", {
                    className: "text-center",
                    children: l.jsxs("button", {
                        onClick: f,
                        className: "btn-secondary px-8 py-3 rounded-xl flex items-center space-x-2 mx-auto",
                        children: [l.jsx(or, {
                            className: "w-4 h-4"
                        }), l.jsx("span", {
                            children: "New Calculation"
                        })]
                    })
                })]
            }), !o && !u && l.jsxs(_.div, {
                className: "glass-morphism-strong rounded-2xl p-12 text-center fade-in",
                children: [l.jsx("div", {
                    className: "mb-8",
                    children: l.jsx(Zl, {
                        className: "w-16 h-16 text-primary mx-auto"
                    })
                }), l.jsx("h3", {
                    className: "text-2xl font-bold text-gray-400 mb-4",
                    children: "Risk Calculator Ready"
                }), l.jsx("p", {
                    className: "text-gray-500 text-lg mb-8",
                    children: "Enter your capital, asset type, and risk preference to get personalized risk management recommendations"
                }), l.jsxs("div", {
                    className: "flex justify-center space-x-8 text-sm",
                    children: [l.jsxs("div", {
                        className: "flex items-center",
                        children: [l.jsx("div", {
                            className: "w-3 h-3 bg-green-400 rounded-full mr-2 pulse-subtle"
                        }), l.jsx("span", {
                            className: "text-gray-400",
                            children: "Position Sizing"
                        })]
                    }), l.jsxs("div", {
                        className: "flex items-center",
                        children: [l.jsx("div", {
                            className: "w-3 h-3 bg-primary rounded-full mr-2 pulse-subtle"
                        }), l.jsx("span", {
                            className: "text-gray-400",
                            children: "Risk Assessment"
                        })]
                    }), l.jsxs("div", {
                        className: "flex items-center",
                        children: [l.jsx("div", {
                            className: "w-3 h-3 bg-blue-400 rounded-full mr-2 pulse-subtle"
                        }), l.jsx("span", {
                            className: "text-gray-400",
                            children: "Profit Targets"
                        })]
                    })]
                })]
            })]
        })
    },
    Lw = () => {
        const {
            t: e,
            isRTL: t
        } = hs(), n = "TJREjJ2GnJuyy26AUkNnN3BdfBGoBcUQqa", r = async i => {
            try {
                await navigator.clipboard.writeText(i)
            } catch (o) {
                console.error("Failed to copy: ", o)
            }
        }, s = () => {
            window.open("https://t.me/ytradix", "_blank")
        };
        return l.jsxs("div", {
            className: "space-y-6",
            children: [l.jsx(_.div, {
                className: "glass-morphism-strong rounded-2xl p-8 border border-orange-500/30 glow-orange",
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .3
                },
                children: l.jsxs("div", {
                    className: `text-center ${t?"text-right":"text-left"}`,
                    children: [l.jsx(_.div, {
                        className: "flex items-center justify-center mb-6",
                        initial: {
                            scale: 0
                        },
                        animate: {
                            scale: 1
                        },
                        transition: {
                            delay: .1
                        },
                        children: l.jsxs("div", {
                            className: "relative",
                            children: [l.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center glow-orange",
                                children: l.jsx(Ed, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), l.jsx("div", {
                                className: "absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center",
                                children: l.jsx(Ad, {
                                    className: "w-3 h-3 text-yellow-900"
                                })
                            })]
                        })
                    }), l.jsx("h3", {
                        className: "text-3xl font-bold text-white mb-3",
                        children: "Premium Trading Signals"
                    }), l.jsx("p", {
                        className: "text-xl text-gray-300 mb-6 font-semibold",
                        children: "Subscribe for Full Access"
                    }), l.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8",
                        children: [l.jsxs("div", {
                            className: "bg-gray-900/50 rounded-xl p-6 border border-gray-700 hover:border-orange-500/50 transition-all duration-200",
                            children: [l.jsx("h4", {
                                className: "text-xl font-bold text-white mb-2",
                                children: "Weekly"
                            }), l.jsx("p", {
                                className: "text-3xl font-black text-orange-400 mb-2",
                                children: "$100"
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm",
                                children: "7 days access"
                            })]
                        }), l.jsxs("div", {
                            className: "bg-gray-900/50 rounded-xl p-6 border border-orange-500/50 hover:border-orange-400 transition-all duration-200 relative",
                            children: [l.jsx("div", {
                                className: "absolute -top-2 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold",
                                children: "POPULAR"
                            }), l.jsx("h4", {
                                className: "text-xl font-bold text-white mb-2",
                                children: "Monthly"
                            }), l.jsx("p", {
                                className: "text-3xl font-black text-orange-400 mb-2",
                                children: "$250"
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm",
                                children: "30 days access"
                            })]
                        }), l.jsxs("div", {
                            className: "bg-gray-900/50 rounded-xl p-6 border border-gray-700 hover:border-orange-500/50 transition-all duration-200",
                            children: [l.jsx("h4", {
                                className: "text-xl font-bold text-white mb-2",
                                children: "Lifetime"
                            }), l.jsx("p", {
                                className: "text-3xl font-black text-orange-400 mb-2",
                                children: "$500"
                            }), l.jsx("p", {
                                className: "text-gray-400 text-sm",
                                children: "Unlimited access"
                            })]
                        })]
                    }), l.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8",
                        children: [l.jsxs("div", {
                            className: "flex items-center justify-center p-3 bg-orange-900/20 rounded-xl border border-orange-500/30",
                            children: [l.jsx(Ad, {
                                className: "w-4 h-4 mr-2 text-primary"
                            }), l.jsx("span", {
                                className: "text-orange-300 font-semibold",
                                children: "Premium Signals"
                            })]
                        }), l.jsxs("div", {
                            className: "flex items-center justify-center p-3 bg-orange-900/20 rounded-xl border border-orange-500/30",
                            children: [l.jsx(xp, {
                                className: "w-4 h-4 mr-2 text-primary"
                            }), l.jsx("span", {
                                className: "text-orange-300 font-semibold",
                                children: "Real-time Alerts"
                            })]
                        }), l.jsxs("div", {
                            className: "flex items-center justify-center p-3 bg-orange-900/20 rounded-xl border border-orange-500/30",
                            children: [l.jsx(Ed, {
                                className: "w-4 h-4 mr-2 text-primary"
                            }), l.jsx("span", {
                                className: "text-orange-300 font-semibold",
                                children: "VIP Access"
                            })]
                        })]
                    })]
                })
            }), l.jsx(_.div, {
                className: "glass-morphism-strong rounded-2xl p-8 border border-green-500/30 glow-green",
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .4
                },
                children: l.jsxs("div", {
                    className: "text-center",
                    children: [l.jsx("div", {
                        className: "flex items-center justify-center mb-6",
                        children: l.jsx("div", {
                            className: "w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center glow-green",
                            children: l.jsx(Md, {
                                className: "w-8 h-8 text-white"
                            })
                        })
                    }), l.jsx("h3", {
                        className: "text-2xl font-bold text-white mb-4",
                        children: "Payment Instructions"
                    }), l.jsx("p", {
                        className: "text-gray-300 mb-6",
                        children: "Send your payment to the USDT wallet address below"
                    }), l.jsxs("div", {
                        className: "bg-gray-900/50 rounded-xl p-6 border border-gray-700 mb-6",
                        children: [l.jsxs("h4", {
                            className: "text-lg font-bold text-white mb-3 flex items-center justify-center",
                            children: [l.jsx(Md, {
                                className: "w-5 h-5 mr-2 text-green-400"
                            }), "USDT Wallet Address (TRC-20)"]
                        }), l.jsx("div", {
                            className: "bg-black rounded-lg p-4 border border-green-500/30",
                            children: l.jsxs("div", {
                                className: "flex items-center justify-between",
                                children: [l.jsx("code", {
                                    className: "text-green-400 font-mono text-sm break-all mr-4",
                                    children: n
                                }), l.jsx("button", {
                                    onClick: () => r(n),
                                    className: "flex-shrink-0 p-2 bg-green-900/30 hover:bg-green-800/50 text-green-400 rounded-lg border border-green-500/50 transition-all duration-200",
                                    title: "Copy address",
                                    children: l.jsx(fw, {
                                        className: "w-4 h-4"
                                    })
                                })]
                            })
                        })]
                    }), l.jsxs("div", {
                        className: "bg-yellow-900/20 rounded-xl p-6 border border-yellow-500/50 mb-6",
                        children: [l.jsxs("div", {
                            className: "flex items-center justify-center mb-3",
                            children: [l.jsx(gp, {
                                className: "w-6 h-6 text-yellow-400 mr-2"
                            }), l.jsx("h4", {
                                className: "text-lg font-bold text-yellow-400",
                                children: "Important Notice"
                            })]
                        }), l.jsxs("div", {
                            className: "text-left space-y-2 text-sm",
                            children: [l.jsxs("p", {
                                className: "text-yellow-300",
                                children: ["• ", l.jsx("strong", {
                                    children: "Use TRON (TRC-20) network only"
                                })]
                            }), l.jsx("p", {
                                className: "text-yellow-300",
                                children: "• Transfers on other networks will not be received"
                            }), l.jsx("p", {
                                className: "text-yellow-300",
                                children: "• After sending, provide the TXID/Hash for confirmation"
                            })]
                        })]
                    }), l.jsx("button", {
                        onClick: s,
                        className: "btn-primary px-8 py-4 rounded-xl font-bold text-lg glow-orange-strong transition-all duration-200 hover:scale-105",
                        children: l.jsxs("div", {
                            className: "flex items-center justify-center space-x-3",
                            children: [l.jsx(yw, {
                                className: "w-5 h-5"
                            }), l.jsx("span", {
                                className: "font-mono",
                                children: "Contact @YTradix"
                            })]
                        })
                    }), l.jsx("p", {
                        className: "text-gray-400 text-sm mt-4",
                        children: "Send payment and contact us with your TXID for instant activation"
                    })]
                })
            })]
        })
    },
    Dw = ({
        onLogout: e
    }) => {
        const {
            t,
            isRTL: n
        } = hs(), [r, s] = N.useState("binary"), [i, o] = N.useState(!1), a = [{
            id: "binary",
            label: "Binary Signals",
            icon: Sn
        }, {
            id: "scanner",
            label: "AI Scanner",
            icon: ir
        }, {
            id: "forex",
            label: "Forex Signals",
            icon: Gt
        }, {
            id: "risk",
            label: "Risk Calculator",
            icon: Zl
        }], u = c => {
            s(c), o(!1)
        };
        return l.jsxs("div", {
            className: "min-h-screen bg-black",
            children: [l.jsx(_.header, {
                className: "relative z-20 p-4 sm:p-6 border-b border-gray-800",
                initial: {
                    opacity: 0,
                    y: -20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .3
                },
                children: l.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [l.jsxs(_.div, {
                        className: `flex items-center space-x-3 sm:space-x-4 ${n?"flex-row-reverse space-x-reverse":""}`,
                        initial: {
                            opacity: 0,
                            x: n ? 20 : -20
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        transition: {
                            delay: .1
                        },
                        children: [l.jsx("div", {
                            className: "w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center glow-orange",
                            children: l.jsx(ir, {
                                className: "w-4 h-4 sm:w-6 sm:h-6 text-white"
                            })
                        }), l.jsxs("div", {
                            children: [l.jsx("h1", {
                                className: "text-lg sm:text-2xl font-black text-white",
                                children: "Pro Trading Neural Terminal"
                            }), l.jsx("p", {
                                className: "text-gray-400 text-xs sm:text-sm mobile-hidden",
                                children: "Advanced AI-powered market intelligence"
                            })]
                        })]
                    }), l.jsxs("div", {
                        className: `flex items-center space-x-2 sm:space-x-4 ${n?"flex-row-reverse space-x-reverse":""}`,
                        children: [l.jsx("div", {
                            className: "mobile-hidden",
                            children: l.jsx(Jl, {})
                        }), l.jsxs("div", {
                            className: "mobile-hidden flex items-center space-x-2 bg-gray-900 px-3 py-2 rounded-lg border border-gray-700",
                            children: [l.jsx("div", {
                                className: "w-2 h-2 bg-primary rounded-full pulse-subtle"
                            }), l.jsx("span", {
                                className: "text-primary text-xs font-bold font-mono",
                                children: "NEURAL: ACTIVE"
                            })]
                        }), l.jsxs("button", {
                            onClick: e,
                            className: "flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 bg-red-900/20 hover:bg-red-900/30 text-red-400 rounded-lg border border-red-500/30 transition-all duration-200",
                            children: [l.jsx(gw, {
                                className: "w-3 h-3 sm:w-4 sm:h-4"
                            }), l.jsx("span", {
                                className: "font-semibold text-xs sm:text-sm mobile-hidden",
                                children: "Disconnect"
                            })]
                        })]
                    })]
                })
            }), l.jsxs("div", {
                className: "md:hidden relative z-20",
                children: [l.jsxs("div", {
                    className: "flex items-center justify-between p-4 bg-gray-900 border-b border-gray-800",
                    children: [l.jsxs("div", {
                        className: "flex items-center space-x-3",
                        children: [l.jsx(Jl, {}), l.jsxs("div", {
                            className: "flex items-center space-x-2 bg-gray-800 px-3 py-1 rounded-lg",
                            children: [l.jsx("div", {
                                className: "w-2 h-2 bg-primary rounded-full pulse-subtle"
                            }), l.jsx("span", {
                                className: "text-primary text-xs font-bold font-mono",
                                children: "ACTIVE"
                            })]
                        })]
                    }), l.jsx("button", {
                        onClick: () => o(!i),
                        className: "p-2 text-white hover:text-primary transition-colors",
                        children: i ? l.jsx(vw, {
                            className: "w-6 h-6"
                        }) : l.jsx(xw, {
                            className: "w-6 h-6"
                        })
                    })]
                }), l.jsx(wn, {
                    children: i && l.jsx(_.div, {
                        className: "absolute top-full left-0 right-0 bg-gray-900 border-b border-gray-800 z-30",
                        initial: {
                            opacity: 0,
                            height: 0
                        },
                        animate: {
                            opacity: 1,
                            height: "auto"
                        },
                        exit: {
                            opacity: 0,
                            height: 0
                        },
                        transition: {
                            duration: .2
                        },
                        children: l.jsx("div", {
                            className: "p-4 space-y-2",
                            children: a.map(c => {
                                const d = c.icon;
                                return l.jsxs("button", {
                                    onClick: () => u(c.id),
                                    className: `w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-bold transition-all duration-200 ${r===c.id?"btn-primary glow-orange":"text-gray-400 hover:text-white hover:bg-gray-800"}`,
                                    children: [l.jsx(d, {
                                        className: "w-5 h-5"
                                    }), l.jsx("span", {
                                        children: c.label
                                    })]
                                }, c.id)
                            })
                        })
                    })
                })]
            }), l.jsx(_.div, {
                className: "hidden md:block relative z-10 px-4 sm:px-6 pt-4 sm:pt-6",
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                transition: {
                    delay: .2
                },
                children: l.jsx("div", {
                    className: "flex space-x-2 bg-gray-900 p-2 rounded-xl border border-gray-800 mobile-grid",
                    children: a.map(c => {
                        const d = c.icon;
                        return l.jsx("button", {
                            onClick: () => s(c.id),
                            className: `flex-1 py-3 px-4 sm:px-6 rounded-lg font-bold transition-all duration-200 ${r===c.id?"btn-primary glow-orange":"text-gray-400 hover:text-white hover:bg-gray-800"}`,
                            children: l.jsxs("div", {
                                className: "flex items-center justify-center space-x-2",
                                children: [l.jsx(d, {
                                    className: "w-4 h-4 sm:w-5 sm:h-5"
                                }), l.jsx("span", {
                                    className: "text-xs sm:text-sm",
                                    children: c.label
                                })]
                            })
                        }, c.id)
                    })
                })
            }), l.jsxs("div", {
                className: "relative z-10 p-4 sm:p-6",
                children: [l.jsxs(wn, {
                    mode: "wait",
                    children: [r === "binary" && l.jsx(_.div, {
                        initial: {
                            opacity: 0,
                            x: -20
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        exit: {
                            opacity: 0,
                            x: 20
                        },
                        transition: {
                            duration: .3
                        },
                        children: l.jsx(Sw, {})
                    }, "binary"), r === "scanner" && l.jsx(_.div, {
                        initial: {
                            opacity: 0,
                            x: 20
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        exit: {
                            opacity: 0,
                            x: -20
                        },
                        transition: {
                            duration: .3
                        },
                        children: l.jsx(bw, {})
                    }, "scanner"), r === "forex" && l.jsx(_.div, {
                        initial: {
                            opacity: 0,
                            x: -20
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        exit: {
                            opacity: 0,
                            x: 20
                        },
                        transition: {
                            duration: .3
                        },
                        children: l.jsx(Aw, {})
                    }, "forex"), r === "risk" && l.jsx(_.div, {
                        initial: {
                            opacity: 0,
                            x: 20
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        exit: {
                            opacity: 0,
                            x: -20
                        },
                        transition: {
                            duration: .3
                        },
                        children: l.jsx(Mw, {})
                    }, "risk")]
                }), l.jsx(_.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        delay: .5
                    },
                    className: "mt-6 sm:mt-8",
                    children: l.jsx(Lw, {})
                })]
            })]
        })
    };

function Rw() {
    const [e, t] = N.useState(!1), n = s => {
        t(s)
    }, r = () => {
        t(!1)
    };
    return l.jsx(uw, {
        children: l.jsx("div", {
            className: "min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950",
            children: l.jsx(wn, {
                mode: "wait",
                children: e ? l.jsx(_.div, {
                    initial: {
                        opacity: 0,
                        scale: 1.05
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    transition: {
                        duration: .6
                    },
                    children: l.jsx(Dw, {
                        onLogout: r
                    })
                }, "trading") : l.jsx(_.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0,
                        scale: .95
                    },
                    transition: {
                        duration: .6
                    },
                    children: l.jsx(ww, {
                        onLogin: n
                    })
                }, "login")
            })
        })
    })
}
Gm(document.getElementById("root")).render(l.jsx(N.StrictMode, {
    children: l.jsx(Rw, {})
}));