package routes

import (
	"nirvor-server/handlers/admin_handler"
	"nirvor-server/middleware"

	"github.com/gin-gonic/gin"
)

func SetAdminServiceRoutes(apiGroup *gin.RouterGroup, handler *admin_handler.IdentityVerificationHandler) {
	adminVerificationRoutes := apiGroup.Group("/admin/verifications")
	adminVerificationRoutes.Use(middleware.RequireAdminAuth())
	{
		adminVerificationRoutes.GET("", handler.GetVerificationsByStatusHandler)
		adminVerificationRoutes.PATCH("/:id/status", handler.UpdateVerificationStatusHandler)
	}
}
