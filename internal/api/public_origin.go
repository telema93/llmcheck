package api

import (
	"fmt"
	"net/url"
	"strings"
)

const defaultPublicOrigin = "https://chanshui.dev"

func parsePublicOrigin(raw string) (*url.URL, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		raw = defaultPublicOrigin
	}
	origin, err := url.Parse(raw)
	if err != nil || (origin.Scheme != "http" && origin.Scheme != "https") || origin.Hostname() == "" ||
		origin.User != nil || origin.RawQuery != "" || origin.ForceQuery || strings.Contains(raw, "#") ||
		(origin.EscapedPath() != "" && origin.EscapedPath() != "/") {
		return nil, fmt.Errorf("CHANSHUI_PUBLIC_ORIGIN must be an HTTP(S) origin without a path, user info, query, or fragment")
	}
	return &url.URL{Scheme: origin.Scheme, Host: origin.Host}, nil
}

// PublicOrigin returns the configured origin for absolute links.
func (s *Server) PublicOrigin() string {
	return s.publicOrigin.String()
}
